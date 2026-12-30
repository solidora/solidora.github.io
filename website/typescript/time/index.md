---
replaces: "`Date`, `setTimeout`, `setInterval`, `performance`, `queueMicrotask`"
---

# @solidora/time ([v0.3.0-typescript](https://github.com/solidora/time-ts/tree/time-v0.3.0))

**Solid clock. Own time. Better tests.**

[`@solidora/time`](https://npmx.dev/package/@solidora/time) is a plain, DI-friendly object that makes time an explicit dependency: a clock, a converter, a scheduler and timings, swappable per call site. In a test, time only moves when your test moves it, and only inside the test that moves it. No global patch, no restore step.

It is date-library agnostic and has no third-party runtime dependencies.

::: tip Full documentation
The [full guide](/typescript/time/guide/) covers clock strategies, adapters, addons, dependency injection and migration.
:::

## Install

::: code-group

```bash [npm]
npm install @solidora/time @solidora/time-adapter-temporal
```

```bash [deno]
deno add jsr:@solidora/time jsr:@solidora/time-adapter-temporal
```

:::

The Temporal adapter needs a global `Temporal`. See [which runtimes have it and how to add it](/typescript/time/adapters/temporal).

Swap `adapter-temporal` for `adapter-dayjs`, `adapter-luxon`, `adapter-moment`, `adapter-moment-timezone` or `adapter-native`, depending on the date library you use. `adapter-native` and `adapter-moment` are UTC-only: with them, type the provider as `IUtcOnlyTimeProvider` instead of `ITimeProvider`.

## Usage

```ts
// PROD: the default production runtime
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

```ts
// TEST: the deterministic runtime
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-temporal";

it("sets the creation date to now", () => {
  const now = "2026-01-01T00:00:00Z";
  using timeProvider = createTimeProvider(adapter)
    .asManual((manual) => manual.withInitialTime(now))
    .create();

  const { createdAt } = new UserService(timeProvider).createUser();
  expect(createdAt.toInstant().toString()).toBe(now);
});
```

## Clock strategies

| Strategy | Behavior | Typical use |
| --- | --- | --- |
| Native | Real time, real timers | Production |
| Fixed | Always the same instant, scheduling a timer throws | Frozen single-instant tests |
| Manual | Advances only when told to | Timer, retry and simulation tests |
| Sequential | Returns the instants you declare, in order | Tests asserting on changing timestamps |

```ts
createTimeProvider(adapter)
  .asArranged((arrange) => arrange.withFixedTime("2026-01-01T00:00Z"))
  .create();
createTimeProvider(adapter)
  .asManual((manual) => manual.withInitialTime("2026-01-01T00:00Z"))
  .create();
createTimeProvider(adapter)
  .asArranged((arrange) => arrange.withTimeSequence(["2026-01-01T00:01Z", 1767225720000]))
  .create();
```

::: warning Manual and sequential clocks run synchronously
A due timer callback fires in-line, as a direct side effect of the call that made it due. That is what makes them deterministic without `await`, but call ordering can differ subtly from a real async run.
:::

## Baseline API

```ts
interface ITimeProvider<TDate> extends IHasAbortSignal, IDisposable {
  clock: IClock<TDate>; // localNow, utcNow, timestampNow, monotonicNow, withTimezone
  converter: IConverter<TDate>; // convertToUtc, convertToLocal
  scheduler: IScheduler; // timers (once, every, recurring, wait), microtasks
  timings: ITimings; // mark, measure, entries, clear
}
```

## Adapters and addons

An **adapter** connects your date library to the core without adding features. An **addon** adds features.

**Adapters:** [Day.js](https://npmx.dev/package/@solidora/time-adapter-dayjs), [Luxon](https://npmx.dev/package/@solidora/time-adapter-luxon), [Moment.js](https://npmx.dev/package/@solidora/time-adapter-moment), [Moment.js with time zones](https://npmx.dev/package/@solidora/time-adapter-moment-timezone), [native `Date`](https://npmx.dev/package/@solidora/time-adapter-native), [Temporal](https://npmx.dev/package/@solidora/time-adapter-temporal).

**Addons:** [animation frame](https://npmx.dev/package/@solidora/time-addon-animation-frame), [compat](https://npmx.dev/package/@solidora/time-addon-compat), [cron](https://npmx.dev/package/@solidora/time-addon-cron), [ETA](https://npmx.dev/package/@solidora/time-addon-eta), [idle](https://npmx.dev/package/@solidora/time-addon-idle).

## Requirements

- TypeScript 5.2 or later, with `esnext.disposable` (or `esnext`) in `lib`, or `@types/node`
- `@solidora/time-adapter-temporal`: TypeScript 6.0 with `esnext.temporal` in `lib`, or 5.2 with your own global `Temporal` types
- ES2022, as ESM or CommonJS
- Node.js, Deno and Bun: see [Compatibility](/typescript/#compatibility)

## Links

- [API reference](/typescript/time/api/)
- [Full guide](/typescript/time/guide/)
- [Source on GitHub](https://github.com/solidora/time-ts)
- [Changelog](https://github.com/solidora/time-ts/blob/main/CHANGELOG.md)
