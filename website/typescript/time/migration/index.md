---
aside: false
---

# 1. Swap the Globals

Moving a codebase onto `@solidora/time` takes three steps, and you can ship after
each one:

1. **Swap the globals**: prefix `setTimeout`, `performance.now()` and friends
   with `timeProvider.compat.`, arguments unchanged.
2. **[Use the time provider API](/typescript/time/migration/time-provider-api)**: rewrite each
   compat call, and each `Date.now()`, to the library's own API.
3. **[Inject the time provider](/typescript/time/migration/injection)**: have your code receive
   the time provider, so a test can hand it a clock it controls.

## Find the call sites

```bash
grep -rnE "\b(set|clear)(Timeout|Interval)\(|queueMicrotask\(|(request|cancel)(AnimationFrame|IdleCallback)\(|performance\.|Date\.now\(|new Date\(\)" src
```

## Create one time provider

```bash
npm install @solidora/time @solidora/time-adapter-temporal @solidora/time-addon-compat
```

```ts
// time-provider.ts
import { createTimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-temporal";
import { addon } from "@solidora/time-addon-compat";

export const timeProvider = createTimeProvider(adapter).use(addon()).asNative().create();
```

The Temporal adapter needs a global `Temporal`. See [which runtimes have it and how to add it](/typescript/time/adapters/temporal).
Pick another [adapter](/typescript/time/adapters/) if you already use a date library.

## Prefix the calls

<div class="tp-compare">
<div>

**Before**

```ts
const poll = setInterval(refresh, 30_000);
const start = performance.now();

setTimeout(() => {
  clearInterval(poll);
  report(performance.now() - start);
}, 60_000);
```

</div>
<div>

**After**

<!-- prettier-ignore -->
```ts
import { timeProvider } from "./time-provider";

const poll = timeProvider.compat.setInterval(refresh, 30_000);
const start = timeProvider.compat.performance.now();

timeProvider.compat.setTimeout(() => {
  timeProvider.compat.clearInterval(poll);
  report(timeProvider.compat.performance.now() - start);
}, 60_000);
```

</div>
</div>

Everything the [compat addon](/typescript/time/addons/compat) covers:

| Global                                                                                     | Compat                                                                                                  |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| `setTimeout`, `clearTimeout`, `setInterval`, `clearInterval`, `queueMicrotask`             | `timeProvider.compat.<same name>`                                                                       |
| `performance.now()`, `.timeOrigin`, `.mark()`, `.measure()`, `.getEntries*()`, `.clear*()` | `timeProvider.compat.performance.<same name>`                                                           |
| `requestAnimationFrame`, `cancelAnimationFrame`                                            | `timeProvider.compat.<same name>`, with [`addon-animation-frame`](/typescript/time/addons/animation-frame) composed too |
| `requestIdleCallback`, `cancelIdleCallback`                                                | `timeProvider.compat.<same name>`, with [`addon-idle`](/typescript/time/addons/idle) composed too                       |

## What changes

- `set*` and `request*` return an `IScheduledHandle` object, not a number.
  Pass it to the matching `clear*` or `cancel*` as before.
- `Date` has no compat equivalent. Each adapter returns its own date type (a
  `Temporal.ZonedDateTime`, a Day.js object, a Luxon `DateTime`...), so dates move straight to
  the clock in [step 2](/typescript/time/migration/time-provider-api#dates).

## Keep migrated files clean

An ESLint rule on the folders you have migrated stops new native calls from
slipping back in:

```js
// eslint.config.js
export default [
  {
    files: ["src/billing/**"],
    rules: {
      "no-restricted-globals": [
        "error",
        "setTimeout",
        "clearTimeout",
        "setInterval",
        "clearInterval",
        "queueMicrotask",
        "performance",
        "requestAnimationFrame",
        "cancelAnimationFrame",
        "requestIdleCallback",
        "cancelIdleCallback",
      ],
    },
  },
];
```

Widen `files` as the migration moves along.
