import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type Theme = "dark" | "light";

interface ThemeState {
  theme: Theme;

  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: "dark",

      // Switch between dark and light themes
      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === "dark" ? "light" : "dark",
        })),

      // Set a specific theme
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: "ghost-ops-theme",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
