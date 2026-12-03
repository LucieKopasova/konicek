/// <reference types="vitest/config" />
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // GitHub Pages serves the app from https://<user>.github.io/konicek/.
  // The dev server stays at the root.
  base: command === "build" ? "/konicek/" : "/",
  plugins: [react(), tailwindcss()],
  test: {
    environment: "node",
  },
}));
