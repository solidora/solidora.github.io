# TypeScript

Solidora providers for TypeScript and JavaScript are published on [npm](https://www.npmjs.com/org/solidora) and [JSR](https://jsr.io/@solidora). They have zero runtime dependencies, ship as ESM and CommonJS, and are tree-shakable.

| Provider | Replaces | Package | Status | API |
| --- | --- | --- | --- | --- |
| [Time](/typescript/time/) | `Date`, `setTimeout`, `setInterval`, `performance`, `queueMicrotask` | `@solidora/time` | Stable | [Reference](/typescript/time/api/) |
| [Random](/typescript/random/) | `Math.random()` | `@solidora/random` | Pre-1.0 | [Reference](/typescript/random/api/) |

## Compatibility

All Solidora TypeScript libraries support:

| Runtime / tool | Minimum version |
| --- | --- |
| Node.js | 20.4 |
| Deno | 1.43 |
| Bun | 1.0.23 |
| TypeScript | 5.2 |
