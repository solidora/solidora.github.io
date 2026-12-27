# With tsyringe

This example registers the time provider as a singleton with tsyringe, through
`instanceCachingFactory()`.

You may want to dispose the time provider when the container shuts down, so
its pending timers do not run once shutdown has started. `container.dispose()`
only disposes instances that tsyringe constructed itself, not a factory's
value, so call `dispose()` yourself:

```ts
import { container, inject, injectable, instanceCachingFactory } from "tsyringe";
import { createTimeProvider, type ITimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-temporal";

export const TIME_PROVIDER = Symbol("TimeProvider");

@injectable()
export class ReminderService {
  constructor(
    @inject(TIME_PROVIDER) private readonly timeProvider: ITimeProvider<Temporal.ZonedDateTime>,
  ) {}
  // ...
}

container.register(TIME_PROVIDER, {
  useFactory: instanceCachingFactory(() => createTimeProvider(adapter).asNative().create()),
});

// on shutdown
container.resolve<ITimeProvider<Temporal.ZonedDateTime>>(TIME_PROVIDER).dispose();
```
