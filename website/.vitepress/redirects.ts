import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The time provider docs used to be the time-ts project site, at /time-ts/. Published READMEs and
// package homepages still link there, so each old page redirects to its new home, anchor kept.
const sections = {
  guide: [
    "index",
    "install",
    "quick-start",
    "mental-model",
    "clock-strategies",
    "native-clock",
    "fixed-clock",
    "manual-clock",
    "sequential-clock",
    "moving-the-clock",
    "timers",
    "microtasks",
    "timings",
    "timezones",
    "testing",
    "vs-jest",
    "vs-sinon",
  ],
  adapters: ["index", "native", "dayjs", "luxon", "moment", "moment-timezone", "temporal", "custom"],
  addons: ["index", "animation-frame", "compat", "cron", "eta", "idle", "custom"],
  "dependency-injection": [
    "index",
    "angular",
    "awilix",
    "inversify",
    "nestjs",
    "tsyringe",
    "typed-inject",
    "typedi",
  ],
  migration: ["index", "injection", "time-provider-api"],
};

// Pages with no counterpart: the home page and playground go to the time guide, the hand-written
// API pages to the generated reference.
const others: Record<string, string> = {
  index: "/typescript/time/",
  playground: "/typescript/time/",
  "api/index": "/typescript/time/api/",
  "api/time-provider": "/typescript/time/api/",
  "api/clock": "/typescript/time/api/",
  "api/converter": "/typescript/time/api/",
  "api/scheduler": "/typescript/time/api/",
  "api/microtasks": "/typescript/time/api/",
  "api/timings": "/typescript/time/api/",
};

// Pages renamed since they were published, old address to new one. A page of the old project site
// also has its address under /time-ts/.
const renamed: Record<string, string> = {
  "typescript/time/guide/system-clock": "/typescript/time/guide/native-clock",
  "time-ts/guide/system-clock": "/typescript/time/guide/native-clock",
};

function page(target: string): string {
  return `<!doctype html>
<html lang="en-US">
<head>
<meta charset="utf-8">
<title>Moved</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="https://solidora.github.io${target}">
<meta http-equiv="refresh" content="0; url=${target}">
<script>location.replace(${JSON.stringify(target)} + location.hash)</script>
</head>
<body><p>This page moved to <a href="${target}">${target}</a>.</p></body>
</html>
`;
}

export function writeRedirects(outDir: string): void {
  const redirects: Record<string, string> = { ...renamed };
  for (const [from, to] of Object.entries(others)) redirects[`time-ts/${from}`] = to;
  for (const [section, pages] of Object.entries(sections)) {
    for (const name of pages) {
      redirects[`time-ts/${section}/${name}`] =
        name === "index" ? `/typescript/time/${section}/` : `/typescript/time/${section}/${name}`;
    }
  }
  for (const [from, to] of Object.entries(redirects)) {
    const file = join(outDir, `${from}.html`);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, page(to));
  }
}
