# Quick Start

## Production

```ts
import { createTimeProvider, type ITimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-temporal";

const timeProvider = createTimeProvider(adapter).asNative().create();

class UserService {
  constructor(private readonly timeProvider: ITimeProvider<Temporal.ZonedDateTime>) {}

  createUser() {
    return { createdAt: this.timeProvider.clock.utcNow() };
  }
}
```

`createTimeProvider(adapter).asNative().create()` builds a **native** clock: real
time, real timers, exactly like calling `new Date()` and timers
directly, just wrapped behind the `ITimeProvider` interface.

The Temporal adapter needs a global `Temporal`.
See [which runtimes have it and how to add it](/typescript/time/adapters/temporal).

## Tests

Deterministic strategies live behind a separate entry point,
`@solidora/time/deterministic`, and take the same adapter. See [Mental Model](/typescript/time/guide/mental-model).

```ts
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-temporal";

const timeProvider = createTimeProvider(adapter)
  .asManual((manual) => manual.withInitialTime("2026-01-01T00:00:00.000Z"))
  .create();

let retries = 0;
timeProvider.scheduler.timers.every({ seconds: 1 }, () => retries++);
timeProvider.clock.moveBy({ seconds: 3 });

expect(retries).toBe(3);
```

Deterministic clocks run synchronously: a due timer callback fires in-line, as a direct side effect of the call
that made it due (`moveBy()` on manual clocks — or `localNow()` and `utcNow()` on sequential
clocks) — not on a real event-loop tick.

Use `timestampNow()` instead when
you only need a value to compute with; it never triggers this.

No `await`, no fake-timer install/restore boilerplate.
