// PostToolUse hook: after Edit/Write, run the project's Prettier on the changed file.
// Cross-platform (macOS, Linux, Windows): plain Node, no jq, no shell.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "..",
);
const prettierBin = path.join(
  projectDir,
  "node_modules",
  "prettier",
  "bin",
  "prettier.cjs",
);

let input = "";
for await (const chunk of process.stdin) input += chunk;

let filePath;
try {
  const payload = JSON.parse(input);
  filePath = payload.tool_input?.file_path ?? payload.tool_response?.filePath;
} catch {
  process.exit(0);
}
if (!filePath) process.exit(0);

const absolute = path.resolve(projectDir, filePath);
const relative = path.relative(projectDir, absolute);
const insideProject =
  relative && !relative.startsWith("..") && !path.isAbsolute(relative);
if (!insideProject || !existsSync(absolute) || !existsSync(prettierBin)) {
  process.exit(0);
}

// cwd = project, so .prettierrc.json and .prettierignore apply.
// --ignore-unknown skips files Prettier can't format (images, SVG, ...).
const result = spawnSync(
  process.execPath,
  [prettierBin, "--write", "--ignore-unknown", "--log-level", "warn", relative],
  { cwd: projectDir, encoding: "utf8" },
);

if (result.status !== 0) {
  // Don't block Claude, just tell it what went wrong.
  console.error(
    `Prettier failed on ${relative}:\n${result.stderr || result.stdout}`,
  );
}
process.exit(0);
