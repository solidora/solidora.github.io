# What is @solidora/time

`@solidora/time` is a DI-friendly plain object that can be used to improve time-related code testability.

It avoids coupling codebase to any Date library or environment's timers.

Therefore, it allows to get rid of any global fake-timer libraries for testing (that patch `Date`/timers
process-wide) and ensure scoped time per tests doesn't affect unrelated code, making tests intent easier to grasp and to maintain.

It groups all time-related baseline functions into an explicit, injectable single interface: an `ITimeProvider` — exposing a **clock**, a **converter**, a
**scheduler**, and **timings**, swappable per call site.

```ts
interface ITimeProvider<TDate> {
  clock: IClock<TDate>; // localNow(), utcNow(), timestampNow(), monotonicNow(), withTimezone()
  converter: IConverter<TDate>; // convertToUtc(), convertToLocal()
  scheduler: IScheduler; // timers (once(), every(), recurring(), wait()), microtasks
  timings: ITimings; // mark(), measure(), entries(), clear()
}
```

[Compare it to Jest fake timers](/typescript/time/guide/vs-jest) or [Compare it to Sinon fake timers](/typescript/time/guide/vs-sinon).

## Why not just mock `Date`?

Mocking `Date` (or `sinon`/`jest` fake timers) patches a global. Every piece
of code that touches the clock during that test is affected, whether or not
it's under test, and every test file has to remember to install and restore
the patch. `@solidora/time` instead makes the clock a constructor argument —
production code takes an `ITimeProvider`, and swaps a **native** clock for a
**manual** or **sequential** one only in the tests that need deterministic
time.

## Type-safe end-to-end

Every public API is generic over the date type your adapter returns —
`ITimeProvider<TDate>`, `IClock<TDate>`, and `IConverter<TDate>` carry it
through, so `clock.utcNow()` and `converter.convertToLocal()` come back typed as
a native `Date`, a Luxon `DateTime`, a `Temporal.ZonedDateTime`, or
whichever adapter you picked — no casts required.

Mistakes such as calling `withTimezone()` on a UTC-only adapter, or forgetting to declare
a time in `asArranged()`, are compile errors, not something you find out at runtime.

See [Mental Model](/typescript/time/guide/mental-model) for how the type-level guarantees are structured.

## No third-party dependencies

The only runtime dependency of `@solidora/time` is `@solidora/core`, which has none. Each adapter depends only on core and the
one date library it adapts — see the
[ARCHITECTURE.md](https://github.com/solidora/time-ts/blob/main/ARCHITECTURE.md#tree-shaking)
documentation for more details.

## The four clock strategies

| Strategy       | Kind          | Behavior                              | Typical use                                                                                                          |
| -------------- | ------------- | ------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| **Native**     | Live          | Real time, real timers                | Production                                                                                                           |
| **Fixed**      | Deterministic | Always the same instant, no timers    | Explicit single-instant tests intent                                                                                 |
| **Manual**     | Deterministic | Advances only when told to            | Majority of time-related tests, timer/retry logic tests, simulation                                                  |
| **Sequential** | Deterministic | Returns a predefined instant sequence | Fine-grained time changes across multiple time reads that couldn't be simulated within the scope of a manual clock |

**Native** lives behind the `@solidora/time` entry point.  
**Fixed**, **Manual**, and **Sequential**
live behind the separate `@solidora/time/deterministic` entry point.  
Tree-shaking ensures a production bundle never pulls in test-only code — see
[Mental Model](/typescript/time/guide/mental-model).  
For detail on each clock, see [Clock Strategies](/typescript/time/guide/clock-strategies).

## Bring your own date library

Six adapters plug in the date type your codebase already uses:  
[Native javascript Date](/typescript/time/adapters/native), [Day.js](/typescript/time/adapters/dayjs),
[Luxon](/typescript/time/adapters/luxon), [Moment.js](/typescript/time/adapters/moment),
[Moment.js + moment-timezone](/typescript/time/adapters/moment-timezone), and [Temporal](/typescript/time/adapters/temporal).

## Addons vs. adapters

An **adapter** simply bridges one date library to the `ITimeProvider` pipeline.  
An **addon** extends a built `@solidora/time` with an extra facade — e.g.
[`@solidora/time-addon-animation-frame`](/typescript/time/addons/) adds a `scheduler.animation`
property backed by the same clock strategy.  
For more details on each, see the [Adapters](/typescript/time/adapters/) or [Addons](/typescript/time/addons/) documentation.
