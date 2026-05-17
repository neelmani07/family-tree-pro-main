import { create } from "zustand";

type Theme = "light" | "dark";
const KEY = "vanshavriksh.theme";

const getInitial = (): Theme => {
  if (typeof window === "undefined") return "light";
  const stored = localStorage.getItem(KEY) as Theme | null;
  if (stored) return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

const apply = (t: Theme) => {
  document.documentElement.classList.toggle("dark", t === "dark");
};

interface ThemeState {
  theme: Theme;
  toggle: () => void;
  init: () => void;
}

export const useTheme = create<ThemeState>((set, get) => ({
  theme: getInitial(),
  toggle: () => {
    const next: Theme = get().theme === "dark" ? "light" : "dark";
    localStorage.setItem(KEY, next);
    apply(next);
    set({ theme: next });
  },
  init: () => apply(get().theme),
}));
