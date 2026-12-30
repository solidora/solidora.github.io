# @solidora/time-addon-compat ([v0.3.0-typescript](https://github.com/solidora/time-ts/tree/time-addon-compat-v0.3.0))

[`@solidora/time-addon-compat`](https://npmx.dev/package/@solidora/time-addon-compat)
adds a `.compat` facade exposing native-style `setTimeout`/`setInterval`/`queueMicrotask`
call signatures on top of a time provider's own timers, plus a `performance`
object with the members of the `performance` global. Each global keeps its
name under `.compat`, so `performance.now()` becomes
`timeProvider.compat.performance.now()`. Like every
[addon](/typescript/time/addons/) it composes in with `.use(addon())` and ships two entry
points — one for a native time provider, one for a deterministic one:

```ts
import { createTimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-temporal";
import { addon } from "@solidora/time-addon-compat";

const timeProvider = createTimeProvider(adapter).use(addon()).asNative().create();

const handle = timeProvider.compat.setTimeout(() => console.log("tick"), 500);
timeProvider.compat.clearTimeout(handle);
```

On a deterministic time provider the same calls run against that runtime's own
simulated clock, so code written against this facade is testable the same way
as code written against `.scheduler`:

```ts
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-temporal";
import { addon } from "@solidora/time-addon-compat/deterministic";

const manual = createTimeProvider(adapter).use(addon()).asManual().create();

let ticks = 0;
manual.compat.setInterval(() => ticks++, 1000);
manual.clock.moveBy({ seconds: 3 });
console.log(ticks); // 3
```

## Why this facade exists

`.scheduler` (`once`/`every`/`recurring`/`wait`) is the library's own API — see
[Deterministic Timers](/typescript/time/guide/timers). This addon exists for the codebase that
already calls `setTimeout`/`setInterval`/`clearTimeout`/etc. directly and wants
to migrate onto a time provider incrementally: swap the call site for
`timeProvider.compat.setTimeout(...)`, without rewriting it to the
`once`/`dispose()` shape first. Under the hood every method delegates straight
to `.scheduler`, so it follows the exact same [clock strategy](/typescript/time/guide/clock-strategies)
rules: real timers on a native clock, synchronous and in-line on
manual and sequential ones, and an error on a fixed clock.

See [Migration](/typescript/time/migration/) for the full path, from compat to an injected
`@solidora/time`.

## The methods

| Method                                     | Delegates to                 | Cancelled by             |
| ------------------------------------------ | ---------------------------- | ------------------------ |
| `setTimeout(callback, delayMs?, ...args)`  | `scheduler.timers.once`      | `clearTimeout(handle)`   |
| `setInterval(callback, delayMs?, ...args)` | `scheduler.timers.every`     | `clearInterval(handle)`  |
| `queueMicrotask(callback)`                 | `scheduler.microtasks.queue` | nothing — it always runs |

`delayMs` defaults to `0` when omitted or negative, matching `.scheduler`.
Any `args` after it are passed to the callback, as the native functions do. Each
`clear*` method is a no-op if the handle's callback already ran or was already
cleared — it just calls `.dispose()` on the `IScheduledHandle` the matching
`set*` method returned.

There is deliberately no `setRecurring` here: nothing native ever had that
signature, so there is no call site to migrate. Self-rescheduling callbacks go
through [`scheduler.timers.recurring`](/typescript/time/api/).

## The performance members

`now()`, `timeOrigin`, `getEntries()`, `getEntriesByName()`, `getEntriesByType()`,
`mark()`, `measure()`, `clearMarks()` and `clearMeasures()` sit on
`.compat.performance`, with the same signatures as the `performance` global,
`measure(name, startMark?, endMark?)` included:

```ts
timeProvider.compat.performance.mark("request-start");
// ...
timeProvider.compat.performance.measure("request", "request-start");
console.log(timeProvider.compat.performance.getEntriesByName("request")[0]?.duration);
```

They map onto the time provider's own [`clock.monotonicNow()`](/typescript/time/api/),
`clock.monotonicOrigin` and [`timings`](/typescript/time/api/), so on a deterministic
time provider they read that runtime's simulated timeline — the point being that
a file calling `performance.mark(...)` and `setTimeout(...)` side by side has one
object to swap them both for. On a native time provider, the `getEntries*`
readers list the host's whole timeline, including entries it records itself
(`resource`, `navigation`...), as the `performance` global does.

## What other addons add here

Using [`addon-animation-frame`](/typescript/time/addons/animation-frame) or
[`addon-idle`](/typescript/time/addons/idle) puts their own native-shaped aliases on this same
facade:

| Method                                    | Added by                | Delegates to                        |
| ----------------------------------------- | ----------------------- | ----------------------------------- |
| `requestAnimationFrame(callback)`         | `addon-animation-frame` | `scheduler.animation.scheduleFrame` |
| `cancelAnimationFrame(handle)`            | `addon-animation-frame` | `handle.dispose()`                  |
| `requestIdleCallback(callback, options?)` | `addon-idle`            | `scheduler.idle.request`            |
| `cancelIdleCallback(handle)`              | `addon-idle`            | `handle.dispose()`                  |

As with the globals, a frame callback receives the frame time and an idle
callback receives a deadline. Each `cancel*` takes the handle its `request*`
returned rather than a numeric id, the same swap `clearTimeout` makes.

The order of the `.use()` calls doesn't matter, and the aliases are on the created provider's type
only when both addons are used:

```ts
const tp = createTimeProvider(adapter)
  .use(compat())
  .use(animation())
  .use(idle())
  .asNative()
  .create();

const frame = tp.compat.requestAnimationFrame(() => draw());
tp.compat.cancelAnimationFrame(frame);
```

## Naming the types

The `.compat` property is typed `ICompatApi`, its `performance` object
`ICompatPerformance`, and `WithCompatApi` names a time provider with this
addon composed in:

```ts
import type { ITimeProvider } from "@solidora/time";
import type { ICompatApi, WithCompatApi } from "@solidora/time-addon-compat";

function pollUntilReady(compat: ICompatApi<Temporal.ZonedDateTime>) {
  compat.setInterval(() => checkReady(), 1000);
}
function schedule(
  tp: ITimeProvider<Temporal.ZonedDateTime> & WithCompatApi<Temporal.ZonedDateTime>,
) {
  pollUntilReady(tp.compat);
}
```

Code that receives a time provider with aliases names them with `WithCompatAnimationFrameAliases`
and `WithCompatIdleAliases`:

```ts
import type { IIdleApi, WithIdleApi } from "@solidora/time-addon-idle";
import type { WithCompatApi, WithCompatIdleAliases } from "@solidora/time-addon-compat";

type Provider = WithIdleApi &
  WithCompatApi<Temporal.ZonedDateTime> &
  WithCompatIdleAliases<IIdleApi["request"]>;
```
