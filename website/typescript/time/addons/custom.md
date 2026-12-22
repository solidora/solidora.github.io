# Writing a Custom Addon

An addon is a plain object with a `name` and an `attach()` function. `attach()`
runs once per created time provider and returns what the addon adds to it.

Export a **factory function** that returns the addon, so each `.use(addon())`
gets its own:

```ts
import type { IAddon } from "@solidora/time";

export interface IGreetingApi {
  greet(): string;
}

export type WithGreetingApi = {
  greeting: IGreetingApi;
};

export function addon<TDate>(): IAddon<TDate, WithGreetingApi> {
  return {
    name: "greeting",
    attach: (host) => ({
      greeting: { greet: () => `hello, it is ${host.clock.timestampNow()}` },
    }),
  };
}
```

```ts
const timeProvider = createTimeProvider(adapter).use(addon()).asNative().create();
timeProvider.greeting.greet();
```

Every built-in addon names the shape it adds `With<Something>Api`, such as
`WithCronApi`, because that is what consumers write to name a time
provider with the addon. `use()` throws when two addons share a name.

## Options

An addon's settings are the arguments of its factory:

```ts
export interface IGreetingOptions {
  readonly name?: string;
}

export function addon<TDate>(options?: IGreetingOptions): IAddon<TDate, WithGreetingApi> {
  const name = options?.name ?? "you";
  return { name: "greeting", attach: () => ({ greeting: { greet: () => `hello ${name}` } }) };
}
```

```ts
createTimeProvider(adapter)
  .use(addon({ name: "Ada" }))
  .asNative()
  .create();
```

## Addons that schedule

What `attach()` returns is merged into the time provider. If your addon hands back
an `IScheduledHandle`, return it under `scheduler`, so it sits beside `timers`,
`microtasks` and the `cron`, `idle` and `animation` addons:

```ts
import type { IAddon, IScheduledHandle } from "@solidora/time";

export type WithReminderApi = {
  scheduler: { reminder: { inAnHour(callback: () => void): IScheduledHandle } };
};

export function addon<TDate>(): IAddon<TDate, WithReminderApi> {
  return {
    name: "reminder",
    attach: (host) => ({
      scheduler: {
        reminder: { inAnHour: (callback) => host.timers.once({ hours: 1 }, callback) },
      },
    }),
  };
}
```

Adding a member the time provider already has throws.

## The host

`attach()` receives an `IAddonHost<TDate>`, which holds what an addon may use:

- `clock`, `timers`, `microtasks` and `timings`, like on the time provider.
- `calendarScheme`, which the [cron addon](/typescript/time/addons/cron) reads to
  follow whatever calendar the adapter uses.
- `assertIsNotDisposed()`, which throws once the time provider is disposed.

Work scheduled through the host follows the
[clock strategy](/typescript/time/guide/clock-strategies), and the time provider cancels it
when it is disposed. An addon has nothing to clean up itself.

## Two entry points

An addon that only uses the host behaves correctly on every clock, so one factory
is enough. Export it from both `index.ts` and `deterministic.ts`, as the cron
and ETA addons do.

Write two factories when the native side needs something a simulated clock can't
have. `@solidora/time-addon-animation-frame` hands work to the host's
`requestAnimationFrame` on the native side and simulates frames on the
deterministic one.

A deterministic factory returns an `IDeterministicAddon<TDate, TSurface>`, from
`@solidora/time/deterministic`. Its host also has `createQueue()`, for entries
that fire with the clock like timers, but that `timers.pendingCount` and
`moveUntil("noTimers")` skip:

```ts
import type { IDeterministicAddon } from "@solidora/time/deterministic";

export function addon<TDate>(): IDeterministicAddon<TDate, WithReminderApi> {
  return {
    name: "reminder",
    attach: (host) => {
      const queue = host.createQueue();
      return {
        scheduler: { reminder: { inAnHour: (callback) => queue.schedule({ hours: 1 }, callback) } },
      };
    },
  };
}
```

## Extending other addons

An addon may also have a `complete(provider)` function. It runs once every addon is
attached, whatever their order, and what it returns is merged the same way. The
[compat addon](/typescript/time/addons/compat) uses it to add `requestAnimationFrame` when the
animation frame addon is there. The type of what it adds comes from an
`IAddonTypeRule`.

For complete examples, read the source of
[`addon-cron`](https://github.com/solidora/time-ts/tree/main/packages/addon-cron/src) (one shared factory),
[`addon-animation-frame`](https://github.com/solidora/time-ts/tree/main/packages/addon-animation-frame/src)
(two factories and an option) and
[`addon-compat`](https://github.com/solidora/time-ts/tree/main/packages/addon-compat/src) (`complete()` and its type rule).
