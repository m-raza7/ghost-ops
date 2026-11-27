import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],

  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;

          if (id.includes("lucide-react")) {
            return "icons";
          }

          if (id.includes("gsap")) {
            return "gsap";
          }

          if (id.includes("motion")) {
            return "motion";
          }

          if (id.includes("react") || id.includes("react-dom")) {
            return "react-vendor";
          }

          if (id.includes("zustand")) {
            return "state";
          }
        },
      },
    },
  },
});
