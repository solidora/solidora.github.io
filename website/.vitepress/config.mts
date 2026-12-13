import { execFileSync } from "node:child_process";
import { defineConfig } from "vitepress";

// The commit actually built: deploy checks out main, so this is right even when the API docs
// workflow triggers the deploy (its GITHUB_SHA is older than the commit it just pushed).
const commit = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
const generatedOn = new Date().toISOString().slice(0, 16).replace("T", " ");
const generated = `Generated on ${generatedOn} UTC (<a href="https://github.com/solidora/solidora.github.io/commit/${commit}">${commit.slice(0, 7)}</a>)`;

export default defineConfig({
  title: "Solidora",
  description: "Injectable providers. Real in production, deterministic in tests.",
  lang: "en-US",
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ["link", { rel: "icon", type: "image/svg+xml", href: "/solidora-mark.svg" }],
    ["link", { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png" }],
    ["meta", { name: "theme-color", content: "#C48F24" }],
    ["meta", { property: "og:title", content: "Solidora" }],
    ["meta", { property: "og:description", content: "Solid core. Own state. Better tests." }],
    ["meta", { property: "og:image", content: "https://solidora.github.io/solidora-avatar-512.png" }],
  ],
  themeConfig: {
    logo: { light: "/solidora-lockup-light.svg", dark: "/solidora-lockup-dark.svg", alt: "Solidora" },
    siteTitle: false,
    nav: [
      { text: "Guide", link: "/guide/getting-started" },
      {
        text: "Languages",
        items: [{ text: "TypeScript", link: "/typescript/" }],
      },
    ],
    sidebar: [
      {
        text: "Guide",
        items: [
          { text: "Getting started", link: "/guide/getting-started" },
        ],
      },
      {
        text: "TypeScript",
        items: [
          { text: "Overview", link: "/typescript/" },
          {
            text: "Time",
            collapsed: false,
            items: [
              { text: "Guide", link: "/typescript/time/" },
              { text: "API reference", link: "/typescript/time/api/" },
            ],
          },
          {
            text: "Random",
            collapsed: false,
            items: [
              { text: "Guide", link: "/typescript/random/" },
              { text: "API reference", link: "/typescript/random/api/" },
            ],
          },
        ],
      },
    ],
    socialLinks: [{ icon: "github", link: "https://github.com/solidora" }],
    editLink: {
      pattern: "https://github.com/solidora/solidora.github.io/edit/main/website/:path",
      text: "Edit this page on GitHub",
    },
    search: { provider: "local" },
    footer: {
      message: `Released under the MIT License.<br>${generated}`,
      copyright: "Solid core. Own state. Better tests.",
    },
  },
});
