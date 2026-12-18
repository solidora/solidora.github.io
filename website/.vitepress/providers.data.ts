// The TypeScript providers, for the packages table on /typescript/. See providers.ts.
import { defineLoader } from "vitepress";
import { type Provider, discoverProviders } from "./providers";

declare const data: Provider[];
export { data };

export default defineLoader({
  watch: ["../typescript/*/index.md", "../typescript/*/api/packages.json"],
  load: () => discoverProviders("typescript"),
});
