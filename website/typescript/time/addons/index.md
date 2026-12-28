# Addons — Overview

An **adapter** only ever bridges a date library into the `ITimeProvider`
pipeline — it adds no new functionality. An **addon** extends the
time provider a builder produces with an extra property, added with
`.use(addon())` before you pick the mode:

```ts
import { createTimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-temporal";
import { addon } from "@solidora/time-addon-animation-frame";

const timeProvider = createTimeProvider(adapter).use(addon()).asNative().create();

timeProvider.scheduler.animation.scheduleFrame(() => console.log("Frame!"));
```

`timeProvider` above is still a plain
`ITimeProvider<Temporal.ZonedDateTime>` — `clock`,
`converter`, `scheduler`, `timings` — plus whatever the addon adds, here a
`scheduler.animation` facade exposing `scheduleFrame`. An addon that schedules
callbacks extends `scheduler`; one that doesn't adds a root property of its own.

| Addon                                              | Property              | Adds                                                                                                               | Contributed type        | npm                                                                       |
| -------------------------------------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------ | ----------------------- | ------------------------------------------------------------------------- |
| [`addon-animation-frame`](/typescript/time/addons/animation-frame) | `scheduler.animation` | `scheduleFrame` — the host's real frames, or simulated ones                                                        | `WithAnimationFrameApi` | [npm](https://npmx.dev/package/@solidora/time-addon-animation-frame) |
| [`addon-compat`](/typescript/time/addons/compat)                   | `.compat`             | native-style `setTimeout`/`setInterval`/`queueMicrotask` and `performance` signatures, for migrating incrementally | `WithCompatApi`         | [npm](https://npmx.dev/package/@solidora/time-addon-compat)          |
| [`addon-cron`](/typescript/time/addons/cron)                       | `scheduler.cron`      | callbacks on 5-field cron schedules, read in the runtime's own timezone                                            | `WithCronApi`           | [npm](https://npmx.dev/package/@solidora/time-addon-cron)            |
| [`addon-eta`](/typescript/time/addons/eta)                         | `.eta`                | estimates of when a job finishes, from reported progress or a fixed expected duration                              | `WithEtaApi`            | [npm](https://npmx.dev/package/@solidora/time-addon-eta)             |
| [`addon-idle`](/typescript/time/addons/idle)                       | `scheduler.idle`      | `request` - callbacks run when the host reports itself idle, or on demand in a test                                | `WithIdleApi`           | [npm](https://npmx.dev/package/@solidora/time-addon-idle)            |

Each one peer-depends on `@solidora/time` and nothing else, so an addon adds no
third-party package to your dependency tree. Adding two addons of the same name throws.

## Naming the composed type

Inference picks all of that up, so you don't normally write the type down. If
you need to — a parameter in a shared helper, say — each addon exports the
shape it contributes, to intersect with the provider type:

```ts
import type { ITimeProvider } from "@solidora/time";
import type { WithAnimationFrameApi } from "@solidora/time-addon-animation-frame";

function animate(
  tp: ITimeProvider<Temporal.ZonedDateTime> & WithAnimationFrameApi<Temporal.ZonedDateTime>,
) {
  tp.scheduler.animation.scheduleFrame(() => {});
}
```

`@solidora/time-addon-cron` exports `WithCronApi` and `@solidora/time-addon-eta`
exports `WithEtaApi` the same way. Annotating the build site instead would drop
the addon's property, so prefer inference there — see
[Naming these types](/typescript/time/api/).

## Addons are split by entry point too

Every addon ships two entry points, like `@solidora/time` itself. Use the addon
that matches your `createTimeProvider`:

```ts
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-temporal";
import { addon } from "@solidora/time-addon-animation-frame/deterministic";

const timeProvider = createTimeProvider(adapter).use(addon()).asManual().create();

timeProvider.scheduler.animation.scheduleFrame(() => console.log("Frame!"));
timeProvider.clock.moveBy({ milliseconds: 20 }); // simulated frame duration elapses
```

`@solidora/time-addon-cron` and `@solidora/time-addon-eta` behave the same on
both sides — they read time through `clock.timestampNow()` and program timers on
`timeProvider.scheduler`, so the clock strategy already decides when their
callbacks run. Two addons differ.
`@solidora/time-addon-animation-frame` calls the host's
`requestAnimationFrame` on the native side and simulates frames against the
runtime's own clock on the deterministic one.
`@solidora/time-addon-idle` calls the host's `requestIdleCallback` on the
native side, while its deterministic half holds every request pending until a
test calls `idle.drain()`, since a simulated clock has no idle to detect.

## Composing more than one

`.use(...)` chains, and each addon contributes its own property:

```ts
import { addon as cron } from "@solidora/time-addon-cron";
import { addon as eta } from "@solidora/time-addon-eta";

const timeProvider = createTimeProvider(adapter).use(cron()).use(eta()).asNative().create();

timeProvider.scheduler.cron.schedule("0 9 * * *", () => reindex());
timeProvider.eta.estimate();
```

Each addon's `addon` export is a factory function: call it for each time provider,
`.use(addon())`, and pass it the addon's options if it has any. Passing `addon` uncalled
is a compile error.

Want a facade of your own? See
[Writing a Custom Addon](/typescript/time/addons/custom).
