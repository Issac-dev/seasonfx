
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    outDir: "plugin-dist",
    emptyOutDir: true,
    minify: "terser",
    lib: {
      entry: "src/core/index.js",
      name: "SeasonFX",
      formats: ["iife"],
      fileName: () => "seasonfx.min.js"
    }
  }
});
