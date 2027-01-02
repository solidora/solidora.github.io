import { execFileSync } from "node:child_process";
import { type DefaultTheme, defineConfig } from "vitepress";
import { discoverDemos } from "./demos";
import { type Provider, discoverProviders } from "./providers";
import { writeRedirects } from "./redirects";

// The commit actually built: deploy checks out main, so this is right even when the API docs
// workflow triggers the deploy (its GITHUB_SHA is older than the commit it just pushed).
const commit = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
const generatedOn = new Date().toISOString().slice(0, 16).replace("T", " ");
const generated = `Generated on ${generatedOn} UTC (<a href="https://github.com/solidora/solidora.github.io/commit/${commit}">${commit.slice(0, 7)}</a>)`;

// Providers whose guide has more pages than the default Guide + API reference pair.
const sidebarItems: Record<string, DefaultTheme.SidebarItem[]> = {
  time: [
    { text: "Guide", link: "/typescript/time/" },
    {
      text: "Introduction",
      collapsed: true,
      items: [
        { text: "What is @solidora/time", link: "/typescript/time/guide/" },
        { text: "Install", link: "/typescript/time/guide/install" },
        { text: "Quick start", link: "/typescript/time/guide/quick-start" },
        { text: "Mental model", link: "/typescript/time/guide/mental-model" },
      ],
    },
    {
      text: "Clock strategies",
      collapsed: true,
      items: [
        { text: "Overview", link: "/typescript/time/guide/clock-strategies" },
        { text: "Native clock", link: "/typescript/time/guide/native-clock" },
        { text: "Fixed clock", link: "/typescript/time/guide/fixed-clock" },
        { text: "Manual clock", link: "/typescript/time/guide/manual-clock" },
        { text: "Sequential clock", link: "/typescript/time/guide/sequential-clock" },
        { text: "Moving the clock", link: "/typescript/time/guide/moving-the-clock" },
      ],
    },
    {
      text: "Concepts",
      collapsed: true,
      items: [
        { text: "Deterministic scheduler", link: "/typescript/time/guide/timers" },
        { text: "Microtasks", link: "/typescript/time/guide/microtasks" },
        { text: "Timings", link: "/typescript/time/guide/timings" },
        { text: "Timezones and local time", link: "/typescript/time/guide/timezones" },
        { text: "Testing with @solidora/time", link: "/typescript/time/guide/testing" },
      ],
    },
    {
      text: "Dependency injection",
      collapsed: true,
      items: [
        { text: "Overview", link: "/typescript/time/dependency-injection/" },
        { text: "With Angular", link: "/typescript/time/dependency-injection/angular" },
        { text: "With Awilix", link: "/typescript/time/dependency-injection/awilix" },
        { text: "With InversifyJS", link: "/typescript/time/dependency-injection/inversify" },
        { text: "With NestJS", link: "/typescript/time/dependency-injection/nestjs" },
        { text: "With tsyringe", link: "/typescript/time/dependency-injection/tsyringe" },
        { text: "With typed-inject", link: "/typescript/time/dependency-injection/typed-inject" },
        { text: "With TypeDI", link: "/typescript/time/dependency-injection/typedi" },
      ],
    },
    {
      text: "Other test frameworks",
      collapsed: true,
      items: [
        { text: "Compared to Jest", link: "/typescript/time/guide/vs-jest" },
        { text: "Compared to Sinon", link: "/typescript/time/guide/vs-sinon" },
      ],
    },
    {
      text: "Migration",
      collapsed: true,
      items: [
        { text: "1. Swap the globals", link: "/typescript/time/migration/" },
        { text: "2. Use the time provider API", link: "/typescript/time/migration/time-provider-api" },
        { text: "3. Inject the time provider", link: "/typescript/time/migration/injection" },
      ],
    },
    {
      text: "Adapters",
      collapsed: true,
      items: [
        { text: "Overview", link: "/typescript/time/adapters/" },
        { text: "Day.js", link: "/typescript/time/adapters/dayjs" },
        { text: "Luxon", link: "/typescript/time/adapters/luxon" },
        { text: "Moment.js", link: "/typescript/time/adapters/moment" },
        { text: "Moment.js + moment-timezone", link: "/typescript/time/adapters/moment-timezone" },
        { text: "Native Date", link: "/typescript/time/adapters/native" },
        { text: "Temporal", link: "/typescript/time/adapters/temporal" },
        { text: "Writing a custom adapter", link: "/typescript/time/adapters/custom" },
      ],
    },
    {
      text: "Addons",
      collapsed: true,
      items: [
        { text: "Overview", link: "/typescript/time/addons/" },
        { text: "Animation frames", link: "/typescript/time/addons/animation-frame" },
        { text: "Compatibility layer", link: "/typescript/time/addons/compat" },
        { text: "Cron schedules", link: "/typescript/time/addons/cron" },
        { text: "ETA estimates", link: "/typescript/time/addons/eta" },
        { text: "Idle callbacks", link: "/typescript/time/addons/idle" },
        { text: "Writing a custom addon", link: "/typescript/time/addons/custom" },
      ],
    },
    { text: "API reference", link: "/typescript/time/api/" },
  ],
};

function defaultItems(provider: Provider): DefaultTheme.SidebarItem[] {
  return [
    ...(provider.guide ? [{ text: "Guide", link: provider.guide }] : []),
    ...(provider.api ? [{ text: "API reference", link: provider.api }] : []),
  ];
}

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
  buildEnd: ({ outDir }) => writeRedirects(outDir),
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
          ...(discoverDemos("typescript", "solidora/demos-ts").length > 0
            ? [{ text: "Demos", link: "/typescript/demos/" }]
            : []),
          {
            text: "Packages",
            collapsed: false,
            items: discoverProviders("typescript").map((provider) => ({
              text: provider.title,
              collapsed: true,
              items: sidebarItems[provider.slug] ?? defaultItems(provider),
            })),
          },
        ],
      },
    ],
    socialLinks: [{ icon: "github", link: "https://github.com/solidora" }],
    editLink: {
      pattern: "https://github.com/solidora/solidora.github.io/edit/main/website/:path",
      text: "Edit this page on GitHub",
    },
    search: {
      provider: "local",
      options: {
        // The search index cuts a title at its first link, so the guides' version is indexed as text.
        _render: (source, env, md) => md.render(source.replace(/^(# .*)\[(.+)\]\(.+?\)/m, "$1$2"), env),
      },
    },
    footer: {
      message: generated,
      copyright: "Released under the MIT License.",
    },
  },
});
