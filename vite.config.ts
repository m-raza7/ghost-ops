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

    // Copy required Cesium static assets
    viteStaticCopy({
      targets: [
        {
          src: `${cesiumSource}/**/*`,
          dest: "cesiumStatic",
        },
      ],
    }),
  ],

  define: {
    CESIUM_BASE_URL: JSON.stringify(cesiumBaseUrl),
  },

  server: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: true,
  },

  build: {
    target: "esnext",
    sourcemap: false,
    chunkSizeWarningLimit: 700,

    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;

          const path = id.replace(/\\/g, "/");

          // Cesium
          if (
            path.includes("/node_modules/cesium/") ||
            path.includes("/node_modules/@cesium/")
          ) {
            return "cesium";
          }

          // MapLibre
          if (path.includes("/node_modules/maplibre-gl/")) {
            return "maplibre";
          }

          // React ecosystem
          if (
            path.includes("/node_modules/react/") ||
            path.includes("/node_modules/react-dom/") ||
            path.includes("/node_modules/react-router/") ||
            path.includes("/node_modules/react-router-dom/")
          ) {
            return "react-vendor";
          }

          // Animation libraries
          if (path.includes("/node_modules/gsap/")) {
            return "gsap";
          }

          if (
            path.includes("/node_modules/motion/") ||
            path.includes("/node_modules/framer-motion/")
          ) {
            return "motion";
          }

          // Icons
          if (path.includes("/node_modules/lucide-react/")) {
            return "icons";
          }

          // State management
          if (path.includes("/node_modules/zustand/")) {
            return "state";
          }
        },
      },
    },
  },
});
