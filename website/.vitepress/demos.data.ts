// The TypeScript demos, for the table on /typescript/demos/. See demos.ts.
import { defineLoader } from "vitepress";
import { type Demo, discoverDemos } from "./demos";

declare const data: Demo[];
export { data };

export default defineLoader({
  load: () => discoverDemos("typescript", "solidora/demos-ts"),
});
