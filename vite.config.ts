/// <reference types="vitest/config" />
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig(({ command, isPreview }) => ({
  // GitHub Pages serves the app from https://<user>.github.io/konicek/, and
  // `vite preview` (command "serve" too) must match the build. Dev stays at "/".
  base: command === "build" || isPreview ? "/konicek/" : "/",
  plugins: [react(), tailwindcss()],
  test: {
    environment: "node",
  },
}));
