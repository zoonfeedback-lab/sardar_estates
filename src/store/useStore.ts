import { create } from 'zustand';

interface AppState {
  isMenuOpen: boolean;
  toggleMenu: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export const useStore = create<AppState>((set) => ({
  isMenuOpen: false,
  toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
  activeSection: 'hero',
  setActiveSection: (section) => set({ activeSection: section }),
}));
