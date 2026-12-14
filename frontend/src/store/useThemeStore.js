import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("Alapneta-theme") || "coffee",
  setTheme: (theme) => {
    localStorage.setItem("Alapneta-theme", theme);
    set({ theme });
  },
}));
