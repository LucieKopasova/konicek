import type { UserConfig } from "vite";
import { describe, expect, it } from "vitest";
import config from "./vite.config";

type ConfigFn = (env: {
  command: "build" | "serve";
  mode: string;
  isPreview?: boolean;
}) => UserConfig;

const resolve = config as unknown as ConfigFn;

describe("vite base path", () => {
  it("builds for the GitHub Pages subpath", () => {
    expect(resolve({ command: "build", mode: "production" }).base).toBe(
      "/konicek/",
    );
  });

  // Regression: `vite preview` runs as command "serve" and used base "/",
  // so the preview page loaded a blank screen (the JS bundle was a 404).
  it("previews with the same subpath as the build", () => {
    expect(
      resolve({ command: "serve", mode: "production", isPreview: true }).base,
    ).toBe("/konicek/");
  });

  it("keeps the dev server at the root", () => {
    expect(resolve({ command: "serve", mode: "development" }).base).toBe("/");
  });
});
