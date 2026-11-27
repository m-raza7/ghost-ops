import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { Environment } from "../types/environment";

interface EnvironmentState {
  activeEnvironment: Environment["id"];
  setEnvironment: (id: Environment["id"]) => void;
}

export const useEnvironmentStore = create<EnvironmentState>()(
  persist(
    (set) => ({
      activeEnvironment: "snow",
      setEnvironment: (id) => set({ activeEnvironment: id }),
    }),
    {
      name: "ghost-ops-environment",
    },
  ),
);
