import { create } from "zustand";

interface AudioState {
  interceptEnabled: boolean;
  toggleIntercept: () => void;
  setInterceptEnabled: (enabled: boolean) => void;
}

export const useAudioStore = create<AudioState>((set) => ({
  interceptEnabled: false,

  toggleIntercept: () =>
    set((state) => ({
      interceptEnabled: !state.interceptEnabled,
    })),

  setInterceptEnabled: (enabled) => set({ interceptEnabled: enabled }),
}));
