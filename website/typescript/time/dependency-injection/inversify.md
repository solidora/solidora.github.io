# With InversifyJS

This example registers the time provider as a singleton with InversifyJS,
through a binding in singleton scope.

You may want to dispose the time provider when the container shuts down, so
its pending timers do not run once shutdown has started. `onDeactivation()`
does it when `container.unbindAll()` runs.

```ts
import { Container, inject, injectable } from "inversify";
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

export const container = new Container();
container
  .bind<ITimeProvider<Temporal.ZonedDateTime>>(TIME_PROVIDER)
  .toDynamicValue(() => createTimeProvider(adapter).asNative().create())
  .inSingletonScope()
  .onDeactivation((timeProvider) => timeProvider.dispose());
container.bind(ReminderService).toSelf();
```
