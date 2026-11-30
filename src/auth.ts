import type { Auth, User } from "firebase/auth";
import type { AppConfig } from "./types.ts";

let currentUser: User | null = null;
let authPromise: Promise<Auth | null> | undefined;

function canMigrateTabSession(apiKey: string, appName: string): boolean {
  try {
    // Firebase's previous session key. Check for its presence without reading it.
    if (
      !Object.hasOwn(sessionStorage, `firebase:authUser:${apiKey}:${appName}`)
    )
      return false;
    const probe = "rumah-tinggal:auth-storage-probe";
    localStorage.setItem(probe, "1");
    localStorage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
}

async function loadAuth(): Promise<Auth | null> {
  const response = await fetch("/api/config");
  if (!response.ok) throw new Error("Konfigurasi login belum dapat dimuat.");
  const config = (await response.json()) as AppConfig;
  if (!config.authConfigured) return null;

  const [
    { deleteApp, initializeApp },
    {
      browserLocalPersistence,
      browserPopupRedirectResolver,
      browserSessionPersistence,
      initializeAuth: initializeFirebaseAuth,
      setPersistence,
    },
  ] = await Promise.all([import("firebase/app"), import("firebase/auth")]);
  const options = {
    persistence: [browserLocalPersistence, browserSessionPersistence],
    popupRedirectResolver: browserPopupRedirectResolver,
  };
  const app = initializeApp(config.firebase);
  const migrate = canMigrateTabSession(config.firebase.apiKey, app.name);
  let auth = initializeFirebaseAuth(app, options);
  await auth.authStateReady();
  if (migrate) {
    await setPersistence(auth, browserLocalPersistence);
    // Bind Firebase's storage listener to the new persistence before use.
    await deleteApp(app);
    auth = initializeFirebaseAuth(initializeApp(config.firebase), options);
    await auth.authStateReady();
  }
  return auth;
}

export async function initializeAuth(
  onChange: (user: User | null) => void,
): Promise<void> {
  authPromise = loadAuth();
  const auth = await authPromise.catch((error) => {
    onChange(null);
    throw error;
  });
  currentUser = auth?.currentUser ?? null;
  onChange(currentUser);
  auth?.onAuthStateChanged((user) => {
    if (user === currentUser) return;
    currentUser = user;
    onChange(user);
  });
}

export async function login(): Promise<void> {
  const auth = await authPromise;
  if (!auth)
    throw new Error("Konfigurasi login Google belum tersedia di server.");
  if (auth.currentUser) return;
  const { signInWithPopup, GoogleAuthProvider } = await import("firebase/auth");
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  await signInWithPopup(auth, provider);
}

export function loginErrorMessage(error: unknown): string {
  const code =
    error && typeof error === "object" && "code" in error
      ? String(error.code)
      : "";
  return code === "auth/popup-closed-by-user"
    ? "Jendela login ditutup. Kamu bisa mencoba lagi."
    : code === "auth/unauthorized-domain"
      ? "Domain ini perlu ditambahkan ke Authorized domains Firebase."
      : code === "auth/popup-blocked"
        ? "Izinkan popup untuk masuk dengan Google."
        : error instanceof Error && !code
          ? error.message
          : "Login belum berhasil. Periksa koneksi dan pengaturan Google/Firebase.";
}

export async function logout(): Promise<void> {
  const auth = await authPromise;
  if (auth) await auth.signOut();
}

export function getUser(): User | null {
  return currentUser;
}

export class AccountRequestError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export async function privateAPI<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const user = currentUser;
  if (!user)
    throw new Error("Masuk dengan Google untuk membuka listing pribadi.");
  const token = await user.getIdToken();
  if (currentUser !== user) throw new Error("Akun berubah. Coba lagi.");
  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");
  headers.set("Authorization", `Bearer ${token}`);
  const response = await fetch(path, {
    ...options,
    headers,
  });
  const result = await response.json();
  if (!response.ok)
    throw new AccountRequestError(
      response.status,
      result.error || "Permintaan belum berhasil. Coba kembali.",
    );
  return result as T;
}
