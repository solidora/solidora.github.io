# With typed-inject

This example registers the time provider as a singleton with typed-inject,
through `provideFactory()`, which caches its value by default. typed-inject
checks the injected names and types at compile time.

You may want to dispose the time provider when the container shuts down, so
its pending timers do not run once shutdown has started. `injector.dispose()`
does it, since it disposes every value the injector provided.

```ts
import { createInjector } from "typed-inject";
import { createTimeProvider, type ITimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-temporal";

export class ReminderService {
  static inject = ["timeProvider"] as const;

  constructor(private readonly timeProvider: ITimeProvider<Temporal.ZonedDateTime>) {}
  // ...
}

export const injector = createInjector().provideFactory("timeProvider", () =>
  createTimeProvider(adapter).asNative().create(),
);
export const reminders = injector.injectClass(ReminderService);
```
