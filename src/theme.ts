import { icon } from "./icons.ts";

export type ColorTheme = "light" | "dark";
type ThemePreference = ColorTheme | "auto";

const storageKey = "rumah-tinggal-theme";
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const choices = [
  { value: "auto", label: "Otomatis", iconName: "monitor" },
  { value: "light", label: "Terang", iconName: "sun" },
  { value: "dark", label: "Gelap", iconName: "moon" },
] as const;

function readPreference(value: string | null): ThemePreference {
  return value === "light" || value === "dark" ? value : "auto";
}

export function activeTheme(): ColorTheme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function themeControlHTML(): string {
  return `<label class="theme-control" title="Tema tampilan">
    <span data-theme-icon aria-hidden="true">${icon("monitor")}</span>
    <span data-theme-label aria-hidden="true">Otomatis</span>
    <select id="appearance-theme" aria-label="Tema tampilan">
      ${choices.map(({ value, label }) => `<option value="${value}">${label}</option>`).join("")}
    </select>
  </label>`;
}

export function setupThemeControl(
  onChange?: (theme: ColorTheme) => void,
): void {
  const control =
    document.querySelector<HTMLSelectElement>("#appearance-theme");
  const symbol = document.querySelector("[data-theme-icon]");
  const label = document.querySelector("[data-theme-label]");
  if (!control || !symbol || !label) return;
  let preference: ThemePreference = "auto";
  try {
    preference = readPreference(localStorage.getItem(storageKey));
  } catch {
    // The control still works when storage access is disabled.
  }

  const apply = () => {
    const choice =
      choices.find(({ value }) => value === preference) ?? choices[0];
    const theme =
      preference === "auto"
        ? systemTheme.matches
          ? "dark"
          : "light"
        : preference;
    const changed = activeTheme() !== theme;
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#111a16" : "#174f43");
    control.value = preference;
    symbol.innerHTML = icon(choice.iconName);
    label.textContent = choice.label;
    if (changed) onChange?.(theme);
  };

  control.addEventListener("change", () => {
    preference = readPreference(control.value);
    try {
      localStorage.setItem(storageKey, preference);
    } catch {
      // Keep the preference for this page when it cannot be saved.
    }
    apply();
  });
  systemTheme.addEventListener("change", () => {
    if (preference === "auto") apply();
  });
  window.addEventListener("storage", (event) => {
    if (event.key !== storageKey && event.key !== null) return;
    preference = readPreference(event.newValue);
    apply();
  });
  apply();
}
