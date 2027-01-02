#!/usr/bin/env node
// Downloads the web demos into website/public, so that the site serves them as they are.
//
//   node scripts/demos.mjs
//
// A demo repo releases each web demo as `<demo>-v<version>`, with its built app attached as
// `<demo>.tgz`. The last release of each one goes to website/public/<language>/demos/<demo>/, which
// git ignores: the site is always built from the releases. GH_TOKEN is optional, and only raises
// GitHub's request limit.

import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync } from "node:fs";
import { resolve } from "node:path";

const repos = [{ name: "solidora/demos-ts", language: "typescript" }];

for (const { name, language } of repos) {
  const demosDir = resolve("website/public", language, "demos");
  rmSync(demosDir, { recursive: true, force: true });
  for (const [demo, { tag, url }] of await findLastBuilds(name)) {
    const dir = resolve(demosDir, demo);
    mkdirSync(dir, { recursive: true });
    execFileSync("tar", ["-xz", "-C", dir], { input: Buffer.from(await (await get(url)).arrayBuffer()) });
    console.log(`${tag} -> ${dir}`);
  }
}

/** The last released build of each demo. GitHub lists the newest releases first. */
async function findLastBuilds(repo) {
  const builds = new Map();
  for (const { tag_name: tag, assets } of await listReleases(repo)) {
    const demo = /^([a-z0-9-]+)-v\d/.exec(tag)?.[1];
    const build = assets.find((asset) => asset.name === `${demo}.tgz`);
    if (build && !builds.has(demo)) builds.set(demo, { tag, url: build.browser_download_url });
  }
  return builds;
}

async function listReleases(repo) {
  const releases = [];
  for (let page = 1; ; page++) {
    const response = await get(`https://api.github.com/repos/${repo}/releases?per_page=100&page=${page}`, {
      ...(process.env.GH_TOKEN && { authorization: `Bearer ${process.env.GH_TOKEN}` }),
    });
    const batch = await response.json();
    releases.push(...batch.filter(({ draft, prerelease }) => !draft && !prerelease));
    if (batch.length < 100) return releases;
  }
}

// A failure stops the deployment: the site stays as it is, rather than losing its demos.
async function get(url, headers = {}) {
  const response = await fetch(url, { headers });
  if (!response.ok) throw new Error(`GET ${url}: ${response.status} ${response.statusText}`);
  return response;
}
