import { create } from 'zustand';

type CursorType = 'default' | 'hover' | 'magnetic' | 'view' | 'click';

interface UIState {
  isMenuOpen: boolean;
  toggleMenu: (open?: boolean) => void;
  cursorType: CursorType;
  setCursorType: (type: CursorType) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isMenuOpen: false,
  toggleMenu: (open) => set((state) => ({ isMenuOpen: open !== undefined ? open : !state.isMenuOpen })),
  cursorType: 'default',
  setCursorType: (type) => set({ cursorType: type }),
}));
