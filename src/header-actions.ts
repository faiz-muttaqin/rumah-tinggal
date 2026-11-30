import type { User } from "firebase/auth";
import { themeControlHTML } from "./theme.ts";

const signInLabel = "Masuk dengan Google";
const checkingLabel = "Memeriksa sesi akun";
const googleLogo =
  "https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg";
type Account = Pick<User, "displayName" | "email">;

export function headerActionsHTML(): string {
  return `<div class="header-actions">
    ${themeControlHTML()}
    <button class="header-icon account-button" id="account-button" type="button" aria-label="${checkingLabel}" title="${checkingLabel}" aria-busy="true" disabled>
      <span class="account-loading" aria-hidden="true">…</span>
      <span class="account-provider" aria-hidden="true" hidden>
        <img src="${googleLogo}" width="18" height="18" alt="" referrerpolicy="no-referrer">
        <span class="account-provider-fallback">G</span>
      </span>
      <span class="account-initials" aria-hidden="true" hidden></span>
    </button>
  </div>`;
}

export function setupAccountButton(
  button: HTMLButtonElement,
): (user: Account | null) => void {
  const provider = button.querySelector<HTMLElement>(".account-provider");
  const logo = provider?.querySelector("img");
  const initials = button.querySelector<HTMLElement>(".account-initials");
  const loading = button.querySelector<HTMLElement>(".account-loading");
  if (!provider || !logo || !initials || !loading) return () => undefined;

  const showFallback = () => {
    logo.hidden = true;
  };
  logo.addEventListener("error", showFallback, { once: true });
  if (logo.complete && !logo.naturalWidth) showFallback();

  return (user) => {
    const name = user?.displayName?.trim();
    const label = user
      ? name
        ? `Keluar dari akun ${name}`
        : "Keluar dari akun"
      : signInLabel;
    button.setAttribute("aria-label", label);
    button.title = label;
    button.removeAttribute("aria-busy");
    button.disabled = false;
    loading.hidden = true;
    provider.hidden = user !== null;
    initials.hidden = user === null;
    if (!user) {
      initials.textContent = "";
      return;
    }

    const names = (name || user.email?.trim() || "Akun").split(/\s+/);
    const first = [...names[0]][0];
    const last = names.length > 1 ? [...names[names.length - 1]][0] : "";
    initials.textContent = (first + last).toLocaleUpperCase("id-ID");
  };
}
