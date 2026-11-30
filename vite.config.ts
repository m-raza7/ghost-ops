import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { viteStaticCopy } from "vite-plugin-static-copy";

const cesiumSource = "node_modules/cesium/Build/Cesium";
const cesiumBaseUrl = "/cesiumStatic/";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),

    // Copy all required Cesium static assets
    viteStaticCopy({
      targets: [
        {
          src: `${cesiumSource}/**/*`,
          dest: "cesiumStatic",
        },
      ],
    }),
  ],

  // Cesium static asset location
  define: {
    CESIUM_BASE_URL: JSON.stringify(cesiumBaseUrl),
  },

  // Development server
  server: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: true,
  },

  // Production build
  build: {
    target: "esnext",
    sourcemap: false,

    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;

          if (id.includes("@cesium")) {
            return "cesium";
          }

          if (id.includes("cesium")) {
            return "cesium";
          }

          if (id.includes("lucide-react")) {
            return "icons";
          }

          if (id.includes("gsap")) {
            return "gsap";
          }

          if (id.includes("motion")) {
            return "motion";
          }

          if (
            id.includes("react-dom") ||
            id.includes("react-router") ||
            id.includes("/node_modules/react/")
          ) {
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
