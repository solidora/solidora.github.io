---
order: 1
replaces: "`Date`, `setTimeout`, `setInterval`, `performance`, `queueMicrotask`"
---

# Time

**Solid clock. Own time. Better tests.**

[`@solidora/time`](https://www.npmjs.com/package/@solidora/time) is a plain, DI-friendly object that makes time an explicit dependency: a clock, a converter, a scheduler and timings, swappable per call site. In a test, time only moves when your test moves it, and only inside the test that moves it. No global patch, no restore step.

It is date-library agnostic, has zero runtime dependencies, and is [several times faster](https://github.com/solidora/time-ts/blob/main/BENCHMARK.md) than Jest or Sinon fake timers.

::: tip Full documentation
The [full guide](/typescript/time/guide/) covers clock strategies, adapters, addons, dependency injection and migration.
:::

## Install

::: code-group

```bash [npm]
npm install @solidora/time @solidora/time-adapter-native
```

```bash [deno]
deno add jsr:@solidora/time jsr:@solidora/time-adapter-native
```

:::

Swap `adapter-native` for `adapter-dayjs`, `adapter-luxon`, `adapter-moment`, `adapter-moment-timezone` or `adapter-temporal`, depending on the date library you use.

## Usage

```ts
// PROD: the default production runtime
import { createTimeProvider, type ITimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-native";

const timeProvider = createTimeProvider.for(adapter).create();

class UserService {
  constructor(private readonly timeProvider: ITimeProvider<Date>) {}

  createUser() {
    return { createdAt: this.timeProvider.clock.utcNow() };
  }
}
```

```ts
// TEST: the deterministic runtime
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-native/deterministic";

it("sets the creation date to now", () => {
  const now = "2026-01-01T00:00:00.000Z";
  using timeProvider = createTimeProvider.for(adapter).asManual().withInitialTime(now).create();

  expect(new UserService(timeProvider).createUser().createdAt).toEqual(new Date(now));
});
```

## Clock strategies

| Strategy | Behavior | Typical use |
| --- | --- | --- |
| System | Real time, real timers | Production |
| Fixed | Always the same instant, timers never fire | Frozen single-instant tests |
| Manual | Advances only when told to | Timer, retry and simulation tests |
| Sequential | Returns a predefined sequence of instants | Tests asserting on changing timestamps |

```ts
createTimeProvider.for(adapter).asFixed().withFixedTime("2026-01-01T00:00Z").create();
createTimeProvider.for(adapter).asManual().withInitialTime("2026-01-01T00:00Z").create();
createTimeProvider
  .for(adapter)
  .asSequential()
  .withSequentialTime("2026-01-01T00:01Z")
  .withSequentialTime(1767225720000)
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

**Adapters:** [Day.js](https://www.npmjs.com/package/@solidora/time-adapter-dayjs), [Luxon](https://www.npmjs.com/package/@solidora/time-adapter-luxon), [Moment.js](https://www.npmjs.com/package/@solidora/time-adapter-moment), [Moment.js with time zones](https://www.npmjs.com/package/@solidora/time-adapter-moment-timezone), [native `Date`](https://www.npmjs.com/package/@solidora/time-adapter-native), [Temporal](https://www.npmjs.com/package/@solidora/time-adapter-temporal).

**Addons:** [animation frame](https://www.npmjs.com/package/@solidora/time-addon-animation-frame), [compat](https://www.npmjs.com/package/@solidora/time-addon-compat), [cron](https://www.npmjs.com/package/@solidora/time-addon-cron), [ETA](https://www.npmjs.com/package/@solidora/time-addon-eta), [idle](https://www.npmjs.com/package/@solidora/time-addon-idle).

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
