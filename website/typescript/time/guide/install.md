# Install

Install the core package plus exactly one adapter — the adapter matching the
date library your codebase already uses:

```bash
npm install @solidora/time @solidora/time-adapter-temporal
```

The Temporal adapter needs a global `Temporal`.
See [which runtimes have it and how to add it](/typescript/time/adapters/temporal).

Swap `adapter-temporal` for one of:

- `@solidora/time-adapter-dayjs`
- `@solidora/time-adapter-luxon`
- `@solidora/time-adapter-moment`
- `@solidora/time-adapter-moment-timezone`
- `@solidora/time-adapter-native`
- your custom adapter for any other cases

Each adapter depends only on `@solidora/time` and its own date library
(a peer dependency) — see [Adapters](/typescript/time/adapters/) for which one fits your
codebase, and which support real IANA timezones vs. UTC-only.

Want to extend a time provider with extra functionality instead of a new
date library? See [Addons](/typescript/time/addons/) — e.g.
[`@solidora/time-addon-animation-frame`](https://npmx.dev/package/@solidora/time-addon-animation-frame).

## Requirements

- Node.js, Deno, Bun, Workers and browsers: see [Compatibility](/typescript/#compatibility).
- TypeScript is optional. To use the types: 5.2 or later, with
  `esnext.disposable` (or `esnext`) in `lib`, or `@types/node`.
  `@solidora/time-adapter-temporal` needs 6.0 with `esnext.temporal` in `lib`,
  or 5.2 with your own global `Temporal` types.
- JavaScript: ES2022, as ESM or CommonJS.

## Package layout

```
@solidora/time                    the builders, the clocks and the types
@solidora/time-adapter-native           native javascript Date (UTC-only)
@solidora/time-adapter-dayjs            Day.js
@solidora/time-adapter-luxon            Luxon
@solidora/time-adapter-moment           Moment.js (UTC-only)
@solidora/time-adapter-moment-timezone  Moment.js + moment-timezone
@solidora/time-adapter-temporal         Temporal (needs a global Temporal)
@solidora/time-addon-animation-frame   Animation Frame API addon (scheduleFrame)
@solidora/time-addon-cron              Cron scheduling addon (standard 5-field cron expressions)
@solidora/time-addon-eta               ETA estimation addon (progress-based and fixed-duration completion estimates)
@solidora/time-addon-idle              Idle callback addon (request, drained on demand on a deterministic clock)
@solidora/time-addon-compat            Compatibility addon (native-style setTimeout/setInterval/queueMicrotask/performance signatures)
```
