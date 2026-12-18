# TypeScript

Solidora providers for TypeScript and JavaScript are published on [npm](https://www.npmjs.com/org/solidora) and [JSR](https://jsr.io/@solidora).  
They have zero runtime dependencies, ship as ESM / CommonJS, and are tree-shakable.

## Compatibility

All Solidora TypeScript libraries guarantee support for:

- TypeScript:  >=5.2
- Node.js: >=20.4
- Deno: >=1.43
- Bun: >=1.1.27
- Cloudflare Workers: compatibility date >=2026-08-04
- Browsers: Chrome and Edge >=137, Firefox >=141

## Packages

| Provider | Replaces | Package | API |
| --- | --- | --- | --- |
| [Time](/typescript/time/) | `Date`, `setTimeout`, `setInterval`, `performance`, `queueMicrotask` | `@solidora/time` | [Reference](/typescript/time/api/) |
| [Random](/typescript/random/) | `Math.random()` | `@solidora/random` | [Reference](/typescript/random/api/) |
| [Cryptography](/typescript/cryptography/) | `crypto.subtle`, `crypto.getRandomValues()` | `@solidora/cryptography` | [Reference](/typescript/cryptography/api/) |
