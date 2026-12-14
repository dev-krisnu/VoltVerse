import { create } from 'zustand';

type UiState = { openCategory: string | null; toggleCategory: (id: string) => void };

/** UI-only state shared across components. Keep high-frequency 3D state out of here. */
export const useUiStore = create<UiState>(set => ({
  openCategory: null,
  toggleCategory: id => set(s => ({ openCategory: s.openCategory === id ? null : id })),
}));
