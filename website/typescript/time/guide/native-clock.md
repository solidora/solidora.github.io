# Native Clock

Built by `asNative()` from `@solidora/time`, the production
entry point. `clock.utcNow()` and `clock.localNow()` return the real current
time, and `timers` methods (`once`, `every`, `recurring`, `wait`) run on the real, native
timers.

```ts
import { createTimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-temporal";

const timeProvider = createTimeProvider(adapter).asNative().create();

timeProvider.clock.utcNow(); // real "now", as a Temporal.ZonedDateTime
timeProvider.scheduler.timers.once({ seconds: 1 }, () => console.log("fired")); // fires ~1s later, for real
```

This is what production code should be constructed with. Everywhere else in
the app, depend on `ITimeProvider<TDate>` rather than on this concrete
strategy, so tests can substitute [Fixed](/typescript/time/guide/fixed-clock),
[Manual](/typescript/time/guide/manual-clock), or [Sequential](/typescript/time/guide/sequential-clock)
instead — built from `@solidora/time/deterministic`, see
[Mental Model](/typescript/time/guide/mental-model).
