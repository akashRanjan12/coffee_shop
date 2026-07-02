import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ThemeState {
  isDark: boolean;
  toggleTheme: () => void;
  setDark: (value: boolean) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      isDark: false,
      toggleTheme: () => set((state) => ({ isDark: !state.isDark })),
      setDark: (value) => set({ isDark: value }),
    }),
    { name: "brew-story-theme" }
  )
);

interface UIState {
  activeSection: string;
  menuOpen: boolean;
  cupsBrewed: number;
  loyaltyPoints: number;
  setActiveSection: (section: string) => void;
  setMenuOpen: (open: boolean) => void;
  incrementCups: () => void;
  addLoyaltyPoints: (points: number) => void;
}

export const useUIStore = create<UIState>((set) => ({
  activeSection: "home",
  menuOpen: false,
  cupsBrewed: 247,
  loyaltyPoints: 340,
  setActiveSection: (section) => set({ activeSection: section }),
  setMenuOpen: (open) => set({ menuOpen: open }),
  incrementCups: () =>
    set((state) => ({ cupsBrewed: state.cupsBrewed + Math.floor(Math.random() * 3) + 1 })),
  addLoyaltyPoints: (points) =>
    set((state) => ({ loyaltyPoints: state.loyaltyPoints + points })),
}));
