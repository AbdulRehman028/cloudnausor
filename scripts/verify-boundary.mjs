import { readdir, readFile } from "node:fs/promises";
import { existsSync, realpathSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const inside = (value) => value === root || value.startsWith(root + path.sep);
const pkg = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
const require = createRequire(import.meta.url);
for (const name of Object.keys(pkg.dependencies)) {
  if (!inside(realpathSync(require.resolve(name))))
    throw new Error(
      `Runtime dependency resolves outside this repository: ${name}`,
    );
}
for (const [name, version] of Object.entries({
  ...pkg.dependencies,
  ...pkg.devDependencies,
})) {
  if (
    name.startsWith("@ecosystem/") ||
    /^(workspace:|link:|file:)/.test(version)
  )
    throw new Error(`External workspace dependency: ${name}`);
}
const config = JSON.parse(
  await readFile(path.join(root, "tsconfig.json"), "utf8"),
);
if (config.extends)
  throw new Error("TypeScript configuration must be self-contained.");
for (const values of Object.values(config.compilerOptions.paths ?? {}))
  for (const value of values)
    if (!inside(path.resolve(root, value)))
      throw new Error("TypeScript alias escapes the repository.");
let checked = 0;
async function visit(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name === "next-env.d.ts") continue;
    if (
      [
        "node_modules",
        ".next",
        ".git",
        ".local",
        "test-results",
        "playwright-report",
      ].includes(entry.name)
    )
      continue;
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await visit(file);
      continue;
    }
    if (!/\.(tsx?|mjs|css)$/.test(entry.name)) continue;
    const source = await readFile(file, "utf8");
    const imports = entry.name.endsWith(".css")
      ? [...source.matchAll(/@(?:import|source)\s+["']([^"']+)["']/g)].map(
          (match) => match[1],
        )
      : ts.preProcessFile(source).importedFiles.map((item) => item.fileName);
    for (const specifier of imports) {
      if (specifier.startsWith("@ecosystem/"))
        throw new Error(`${file}: unresolved parent workspace import`);
      let target;
      if (specifier.startsWith("."))
        target = path.resolve(path.dirname(file), specifier);
      else if (specifier.startsWith("@/"))
        target = path.resolve(root, "src", specifier.slice(2));
      else continue;
      if (!inside(target))
        throw new Error(`${file}: import escapes the repository: ${specifier}`);
      if (
        !["", ".ts", ".tsx", ".mjs", ".css", "/index.ts", "/index.tsx"].some(
          (extension) => existsSync(target + extension),
        )
      )
        throw new Error(`${file}: missing local import: ${specifier}`);
    }
    checked++;
  }
}
await visit(root);
console.log(
  `Standalone boundary verified: ${checked} source/configuration files; no parent imports or workspace dependencies.`,
);
