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
          "vendor-3d": ["three"],
          "vendor-map": ["leaflet"]
        }
      }
    }
  }
});
