// Finds the providers of a language from their folders, so a provider shows up on the site as soon
// as its first release generates API pages, with or without a hand-written guide.
//
//   website/<language>/<provider>/index.md           the guide (optional)
//   website/<language>/<provider>/api/packages.json  written by scripts/api-docs.mjs (optional)
//
// A guide gives the title (its first `# heading`) and, in its front matter, `order` (position in
// the sidebar and the packages table) and `replaces` (Markdown, for the packages table). Without a
// guide, the title comes from the folder name, `replaces` stays empty, and the provider goes after
// the ones that have a guide.

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

export interface Provider {
  /** Folder name, e.g. `time`. */
  slug: string;
  title: string;
  /** Link to the guide, or to the API reference when there is no guide. */
  link: string;
  guide?: string;
  api?: string;
  /** Main package name, e.g. `@solidora/time`. */
  packageName?: string;
  /** Markdown: what the provider makes injectable. */
  replaces?: string;
  order: number;
}

const websiteDir = resolve(__dirname, "..");

export function discoverProviders(language: string): Provider[] {
  const languageDir = join(websiteDir, language);
  const providers: Provider[] = [];
  for (const entry of readdirSync(languageDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const slug = entry.name;
    const guideFile = join(languageDir, slug, "index.md");
    const packagesFile = join(languageDir, slug, "api", "packages.json");
    const hasGuide = existsSync(guideFile);
    const packages: Record<string, string> = existsSync(packagesFile) ? JSON.parse(readFileSync(packagesFile, "utf8")) : {};
    if (!hasGuide && Object.keys(packages).length === 0) continue;

    const names = Object.keys(packages);
    const packageName = names.find((name) => name.endsWith(`/${slug}`)) ?? names[0];
    const guide = hasGuide ? readGuide(guideFile) : undefined;
    const base = `/${language}/${slug}/`;
    providers.push({
      slug,
      title: guide?.title ?? slug[0].toUpperCase() + slug.slice(1),
      link: hasGuide ? base : `${base}api/`,
      guide: hasGuide ? base : undefined,
      api: existsSync(packagesFile) ? `${base}api/` : undefined,
      packageName: packageName ?? guide?.packageName,
      replaces: guide?.frontmatter.replaces,
      order: Number(guide?.frontmatter.order ?? Number.POSITIVE_INFINITY),
    });
  }
  return providers.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

function readGuide(file: string) {
  const text = readFileSync(file, "utf8");
  const frontmatter: Record<string, string> = {};
  const block = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  for (const line of block?.[1].split(/\r?\n/) ?? []) {
    const pair = /^(\w+):\s*(.*)$/.exec(line);
    if (pair) frontmatter[pair[1]] = pair[2].replace(/^(["'])(.*)\1$/, "$2");
  }
  const title = /^# (.+)$/m.exec(text)?.[1].trim();
  const packageName = /\[`(@solidora\/[^`]+)`\]/.exec(text)?.[1];
  return { frontmatter, title, packageName };
}
