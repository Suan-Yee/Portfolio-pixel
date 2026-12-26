export type ThemeId = "classic" | "cool" | "neutral";

export const THEME_KEY = "pixel-theme";

export const themes: { id: ThemeId; name: string; note: string; swatch: [string, string, string] }[] = [
  { id: "classic", name: "Classic", note: "The current olive and sage look.", swatch: ["#272e30", "#c4dda9", "#bdc8c2"] },
  { id: "cool", name: "A · Cool", note: "Blue-charcoal windows and a soft periwinkle accent.", swatch: ["#1b2333", "#b4c0ff", "#c3cce0"] },
  { id: "neutral", name: "B · Neutral", note: "Neutral charcoal with a light accent.", swatch: ["#1b1b1b", "#f0f0f0", "#cfcfcf"] },
];

export function isThemeId(value: unknown): value is ThemeId {
  return value === "classic" || value === "cool" || value === "neutral";
}

export function readTheme(): ThemeId {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (isThemeId(stored)) return stored;
  } catch {}
  return "classic";
}

export function applyTheme(theme: ThemeId) {
  if (theme === "classic") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {}
}
