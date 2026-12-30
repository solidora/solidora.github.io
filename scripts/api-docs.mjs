#!/usr/bin/env node
// Regenerates one provider's API reference from the packages attached to its GitHub release.
//
//   node scripts/api-docs.mjs <repo> [<package.tgz>...]
//
// <repo> is the provider repo name, e.g. `time-ts`: the part before the last `-` is the provider
// and the suffix picks the language and the tool. Each .tgz is a packed package (`npm pack`
// layout, everything under package/), exactly as the release attached it.
//
// Only the released packages are touched: website/<language>/<provider>/api/<package>/ is wiped and
// rebuilt for each of them, then the provider's API index is rewritten from api/packages.json,
// which remembers every package generated so far and its version. With no
// tarball, only the index is rewritten. The site finds providers from their folders
// (website/.vitepress/providers.ts), so a provider without a guide still shows up, API only.
//
// With STATUS_FILE set, writes what was generated and any warnings there as JSON, for the release
// that asked for it (solidora/_workflows notify-website reads it back), and adds a table to the
// job summary.

import { execFileSync } from "node:child_process";
import { appendFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const LANGUAGES = {
  ts: { dir: "typescript", generate: typedoc },
};

const [repo, ...tarballs] = process.argv.slice(2);
if (!repo) {
  console.error("usage: node scripts/api-docs.mjs <repo> [<package.tgz>...]");
  process.exit(1);
}

const match = /^([a-z0-9]+(?:-[a-z0-9]+)*)-([a-z]+)$/.exec(repo);
const language = match && LANGUAGES[match[2]];
if (!language) {
  console.error(`${repo}: no API docs tool for this repo (expected <provider>-<lang>, lang in ${Object.keys(LANGUAGES)})`);
  process.exit(1);
}
const provider = match[1];
const providerPath = `/${language.dir}/${provider}/`;
const apiDir = resolve("website", language.dir, provider, "api");

// Unpack every tarball side by side, so a package importing another released one resolves it.
const work = mkdtempSync(join(tmpdir(), "api-docs-"));
const packages = tarballs.map((tarball) => {
  const name = JSON.parse(execFileSync("tar", ["-xzOf", tarball, "package/package.json"], { encoding: "utf8" })).name;
  const dir = join(work, "node_modules", name);
  mkdirSync(dir, { recursive: true });
  execFileSync("tar", ["-xzf", resolve(tarball), "-C", dir, "--strip-components=1"]);
  return { dir, manifest: JSON.parse(readFileSync(join(dir, "package.json"), "utf8")) };
});

const index = readIndex();
for (const pkg of packages) {
  const out = join(apiDir, unscoped(pkg.manifest.name));
  rmSync(out, { recursive: true, force: true });
  await language.generate(pkg, out, work);
  index[pkg.manifest.name] = pkg.manifest.version;
  console.log(`${pkg.manifest.name}@${pkg.manifest.version} -> ${out}`);
}
writeIndex(index);
rmSync(work, { recursive: true, force: true });
writeStatus();

/** Warnings don't fail the run: they are reported here and in the release that asked for it. */
function writeStatus() {
  const warnings = [];
  if (!existsSync(resolve("website", language.dir, provider, "index.md"))) {
    warnings.push({ check: "Guide", message: `No guide at ${providerPath}: the site shows the API reference only.` });
  }
  for (const { message } of warnings) console.log(`::warning title=Website::${message}`);
  const status = {
    repo,
    path: providerPath,
    packages: packages.map(({ manifest }) => ({ name: manifest.name, version: manifest.version })),
    warnings,
  };
  if (process.env.STATUS_FILE) writeFileSync(process.env.STATUS_FILE, `${JSON.stringify(status, null, 2)}\n`);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, statusSummary(status));
}

function statusSummary(status) {
  const rows = [
    ...status.packages.map((pkg) => ["API pages", "✅", `${pkg.name} ${pkg.version}`]),
    ...status.warnings.map(({ check, message }) => [check, "⚠️", message]),
  ];
  if (!status.warnings.some(({ check }) => check === "Guide")) rows.push(["Guide", "✅", status.path]);
  return [
    `### Website status for ${status.repo}`,
    "",
    "| Check | Status | Details |",
    "|---|---|---|",
    ...rows.map((row) => `| ${row.map((cell) => String(cell).replaceAll("|", "\\|")).join(" | ")} |`),
    "",
  ].join("\n");
}

// TypeScript: TypeDoc over the published .d.ts files, never the source, so the reference shows
// exactly what a consumer gets. Peer dependencies aren't installed, hence skipErrorChecking.
async function typedoc({ dir, manifest }, out, work) {
  const { Application } = await import("typedoc");
  const entryPoints = typeEntryPoints(dir, manifest);
  if (entryPoints.length === 0) throw new Error(`${manifest.name}: no .d.ts entry point found`);

  const tsconfig = join(work, `tsconfig.${unscoped(manifest.name)}.json`);
  writeFileSync(
    tsconfig,
    JSON.stringify({
      compilerOptions: { module: "esnext", moduleResolution: "bundler", target: "esnext", strict: true, skipLibCheck: true, noEmit: true },
      files: entryPoints,
    }),
  );

  const app = await Application.bootstrapWithPlugins({
    entryPoints,
    tsconfig,
    out,
    name: manifest.name,
    readme: "none",
    plugin: ["typedoc-plugin-markdown", "typedoc-vitepress-theme"],
    docsRoot: resolve("website"),
    entryFileName: "index",
    skipErrorChecking: true,
    excludePrivate: true,
    excludeInternal: true,
    disableSources: true,
    hideGenerator: true,
    githubPages: false,
    logLevel: "Warn",
  });
  const project = await app.convert();
  if (!project) throw new Error(`${manifest.name}: TypeDoc could not convert the package`);
  await app.generateOutputs(project);
}

/** The .d.ts file behind each public subpath in `exports`, falling back to `types`. */
function typeEntryPoints(dir, manifest) {
  const entries = new Set();
  const declarationFor = (target) => {
    if (typeof target !== "string") return undefined;
    if (/\.d\.[cm]?ts$/.test(target)) return target;
    const candidate = target.replace(/\.(m|c)?js$/, (_, kind) => `.d.${kind ?? ""}ts`);
    return candidate !== target && existsSync(join(dir, candidate)) ? candidate : undefined;
  };
  for (const [subpath, target] of Object.entries(manifest.exports ?? {})) {
    if (subpath.endsWith("package.json")) continue;
    const conditions = typeof target === "string" ? { default: target } : target;
    const file = declarationFor(conditions.types) ?? declarationFor(conditions.import) ?? declarationFor(conditions.default) ?? declarationFor(conditions.require);
    if (file) entries.add(join(dir, file));
  }
  if (entries.size === 0 && manifest.types) entries.add(join(dir, manifest.types));
  return [...entries];
}

function unscoped(name) {
  return name.replace(/^@[^/]+\//, "");
}

function readIndex() {
  const file = join(apiDir, "packages.json");
  return existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
}

function writeIndex(index) {
  const sorted = Object.fromEntries(Object.entries(index).sort(([a], [b]) => a.localeCompare(b)));
  mkdirSync(apiDir, { recursive: true });
  writeFileSync(join(apiDir, "packages.json"), `${JSON.stringify(sorted, null, 2)}\n`);
  const title = provider[0].toUpperCase() + provider.slice(1).replaceAll("-", " ");
  const rows = Object.entries(sorted).map(([name, version]) => `| [\`${name}\`](./${unscoped(name)}/) | ${version} |`);
  writeFileSync(
    join(apiDir, "index.md"),
    [
      "<!-- Generated by scripts/api-docs.mjs from the provider's releases. Do not edit. -->",
      "",
      `# ${title} API reference`,
      "",
      "Generated from the type declarations each release ships.",
      "",
      ...(rows.length > 0 ? ["| Package | Version |", "| --- | --- |", ...rows] : ["Nothing generated yet: it appears with the next release."]),
      "",
    ].join("\n"),
  );
}
