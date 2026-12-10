import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "./",
  plugins: [react()],
  esbuild: {
    drop: ["console", "debugger"]
  },
  build: {
    sourcemap: false,
    minify: "esbuild",
    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom"],
          "vendor-motion": ["motion"],
          "vendor-icons": ["@hugeicons/react", "@hugeicons/core-free-icons"],
          "vendor-3d": ["three"],
          "vendor-map": ["leaflet"]
        }
      }
    }
  }
});
