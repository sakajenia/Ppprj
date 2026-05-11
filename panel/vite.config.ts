import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteStaticCopy } from "vite-plugin-static-copy";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [
    react(),
    viteStaticCopy({
      targets: [
        { src: resolve(__dirname, "uxp/manifest.json"), dest: "." },
        { src: resolve(__dirname, "../engine/**/*.jsx"), dest: "engine" },
      ],
    }),
  ],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2020",
    rollupOptions: {
      input: resolve(__dirname, "index.html"),
      external: ["uxp", "premierepro", "fs"],
    },
  },
  resolve: {
    alias: {
      "@autoeditai/shared": resolve(__dirname, "../shared/src/index.ts"),
    },
  },
});
