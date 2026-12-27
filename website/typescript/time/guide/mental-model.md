# Mental Model

One pipeline turns an adapter (a date library, described for `@solidora/time`)
into an `ITimeProvider`:

```
Adapter
  -> createTimeProvider(adapter)
  -> .use(addon()) for each addon
  -> a mode: .asNative(), or .asArranged(...) / .asManual(...)
  -> .withTimezone(...), on a timezone-aware adapter
  -> .create()
  -> ITimeProvider { clock, converter, scheduler, timings }
```

The builder makes you go through these steps in order: addons first, then the
mode, then its settings.

## Two entry points, on purpose

`@solidora/time` only builds **native** time providers, on the host's real clock
and timers. The deterministic ones, **arranged** (a fixed time or a sequence) and
**manual**, live behind a separate entry point:

```ts
// production
import { createTimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-temporal";

createTimeProvider(adapter).asNative().create();
```

```ts
// tests
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-temporal";

createTimeProvider(adapter).asManual().create();
```

Both `createTimeProvider` functions share the same name and take the same
adapter, but come from different modules. A production bundle that only imports
`@solidora/time` never pulls in the deterministic code, since bundlers drop an
entry point that is never imported. The repository's
[ARCHITECTURE.md](https://github.com/solidora/time-ts/blob/main/ARCHITECTURE.md#tree-shaking)
explains how CI verifies this.

Every mode takes its inputs in one function: `asArranged((arrange) => ...)`
declares the times to return and `asManual((manual) => ...)` optionally sets the
starting point. The function returns the options it was given, so forgetting to
declare a time is a compile error.

## Two kinds of adapters, on purpose

Not every date library can represent an arbitrary IANA timezone: native
`Date` and plain Moment.js cannot; Day.js, Luxon, Moment.js +
moment-timezone, and Temporal can. Rather than one interface with an
optional or runtime-checked `localNow()`, `@solidora/time` keeps two parallel
sets of types: `IAdapter`, `ITimeProvider` and `IClock` for timezone-aware
adapters, and `IUtcOnlyAdapter`, `IUtcOnlyTimeProvider` and `IUtcOnlyClock` for
UTC-only ones. Each adapter carries a literal-typed
`supportsLocalTime: true | false` that tells them apart.

In practice, a UTC-only provider has no `localNow()`, `withTimezone()` or
`hostTimezone()` on its clock, and no `withTimezone()` on its builder. Those
methods don't exist on the type, rather than throwing at runtime. See
[Timezones & Local Time](/typescript/time/guide/timezones) for which adapters support which.

## Addons add features, adapters don't

`.use(addon())`, available on both entry points before you pick a mode, extends
the time provider with something beyond `clock`, `converter`, `scheduler` and
`timings`, such as `scheduler.animation` from
[`@solidora/time-addon-animation-frame`](/typescript/time/addons/animation-frame). An addon
that schedules callbacks extends `scheduler` rather than the root, so everything
handing back an `IScheduledHandle` stays in one place. An adapter only
bridges a date library.

Further reading: the repository's
[ARCHITECTURE.md](https://github.com/solidora/time-ts/blob/main/ARCHITECTURE.md)
goes deeper into how the packages fit together.
