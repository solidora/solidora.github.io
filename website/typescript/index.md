# TypeScript

Solidora providers for TypeScript and JavaScript are published on [npm](https://www.npmjs.com/org/solidora) and [JSR](https://jsr.io/@solidora).  
Tree-shakable, type-safe, DI-friendly, and ship as ESM / CommonJS.

## Code Quality

### Quality checks

All Solidora TypeScript libraries are guarantee to be:
- Fully typed
- Passing CodeQL
- 100% covered by tests
- CRAP score <= 6


### Compatibility matrix

All Solidora TypeScript libraries guarantee compatibility for:

- TypeScript:  >=5.2
- Node.js: >=20.4
- Deno: >=1.43
- Bun: >=1.1.27
- Cloudflare Workers: compatibility date >=2026-08-04
- Browsers: Chrome and Edge >=137, Firefox >=141

## Packages

<script setup>
import { data as providers } from "../.vitepress/providers.data";

// `code` spans in front matter Markdown, as inline code; everything else as text.
const inline = (markdown) =>
  (markdown ?? "")
    .split("`")
    .map((part, index) => {
      const text = part.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
      return index % 2 ? `<code>${text}</code>` : text;
    })
    .join("");
</script>

<table>
  <thead>
    <tr><th>Provider</th><th>Replaces</th><th>Package</th><th>API</th></tr>
  </thead>
  <tbody>
    <tr v-for="provider in providers" :key="provider.slug">
      <td><a :href="provider.link">{{ provider.title }}</a></td>
      <td v-html="inline(provider.replaces)"></td>
      <td><code v-if="provider.packageName">{{ provider.packageName }}</code></td>
      <td><a v-if="provider.api" :href="provider.api">Reference</a></td>
    </tr>
  </tbody>
</table>
