---
aside: false
---

# 3. Inject the time provider

After steps 1 and 2 your code calls a time provider, but it still imports the
one from `time-provider.ts`, so a test cannot swap it. Make it a parameter
instead: the code receives a time provider, the app passes the real one, and a
test passes one whose clock it moves.

## Receive it

<div class="tp-compare">
<div>

**Imported**

```ts
import { timeProvider } from "./time-provider";

export function scheduleReminder(send: () => void) {
  timeProvider.scheduler.timers.once({ minutes: 5 }, send);
}
```

</div>
<div>

**Injected**

<!-- prettier-ignore -->
```ts
import type { ITimeProvider } from "@solidora/time";

export function scheduleReminder(
  timeProvider: ITimeProvider<Temporal.ZonedDateTime>,
  send: () => void,
) {
  timeProvider.scheduler.timers.once({ minutes: 5 }, send);
}
```

</div>
</div>

A class takes it in its constructor:

```ts
class ReminderService {
  constructor(private readonly timeProvider: ITimeProvider<Temporal.ZonedDateTime>) {}

  schedule(send: () => void) {
    this.timeProvider.scheduler.timers.once({ minutes: 5 }, send);
  }
}
```

`ITimeProvider<TDate>` fits the timezone-aware adapters, such as
`adapter-temporal`, and `IUtcOnlyTimeProvider<TDate>` the UTC-only ones, such as
`adapter-native` (see [Adapters](/typescript/time/adapters/)). Code still on
compat also takes `WithCompatApi<Temporal.ZonedDateTime>`, imported from
`@solidora/time-addon-compat`.

## Pass it from the entry point

Create the time provider once, where the app starts, and hand it down.
`time-provider.ts` can go once nothing imports it.

```ts
// main.ts
import { createTimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-temporal";

const timeProvider = createTimeProvider(adapter).asNative().create();
const reminders = new ReminderService(timeProvider);
```

## Better tests

The same code now runs on a manual clock, with no fake timers to install or
restore:

```ts
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-temporal";

it("sends the reminder after five minutes", () => {
  using timeProvider = createTimeProvider(adapter).asManual().create();
  const send = vi.fn();

  scheduleReminder(timeProvider, send);
  timeProvider.clock.moveBy({ minutes: 4 });
  expect(send).not.toHaveBeenCalled();

  timeProvider.clock.moveBy({ minutes: 1 });
  expect(send).toHaveBeenCalledOnce();
});
```

[Testing With `@solidora/time`](/typescript/time/guide/testing) covers the other clock
strategies, and [Dependency Injection](/typescript/time/dependency-injection/) wires the
time provider into NestJS, Angular and other containers. Coming from
`jest.useFakeTimers()` or `sinon.useFakeTimers()`? See
[Compared to Jest](/typescript/time/guide/vs-jest) and [Compared to Sinon](/typescript/time/guide/vs-sinon).
