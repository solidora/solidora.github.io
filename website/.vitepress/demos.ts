// Finds the demos of a language from the builds that scripts/demos.mjs downloaded, so a demo shows
// up on the site with its first release.

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

export interface Demo {
  title: string;
  link: string;
  /** HTML: the description of the demo's own page. */
  description: string;
  source: string;
}

const publicDir = resolve(__dirname, "../public");

export function discoverDemos(language: string, repo: string): Demo[] {
  const demosDir = join(publicDir, language, "demos");
  if (!existsSync(demosDir)) return [];
  return readdirSync(demosDir)
    .sort()
    .map((slug) => {
      const page = readFileSync(join(demosDir, slug, "index.html"), "utf8");
      return {
        title: slug[0].toUpperCase() + slug.slice(1).replaceAll("-", " "),
        link: `/${language}/demos/${slug}/`,
        description: /<meta\s+name="description"\s+content="([^"]*)"/.exec(page)?.[1] ?? "",
        source: `https://github.com/${repo}/tree/main/apps/${slug}`,
      };
    });
}
