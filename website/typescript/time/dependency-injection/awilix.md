# With Awilix

This example registers the time provider as a singleton with Awilix, through
`singleton()`. Awilix resolves by name, so no token is needed.

You may want to dispose the time provider when the container shuts down, so
its pending timers do not run once shutdown has started. `disposer()` does it
when `container.dispose()` runs.

```ts
import { asClass, asFunction, createContainer } from "awilix";
import { createTimeProvider, type ITimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-temporal";

export class ReminderService {
  private readonly timeProvider: ITimeProvider<Temporal.ZonedDateTime>;

  constructor({ timeProvider }: { timeProvider: ITimeProvider<Temporal.ZonedDateTime> }) {
    this.timeProvider = timeProvider;
  }
  // ...
}

export const container = createContainer({ strict: true }).register({
  timeProvider: asFunction(() => createTimeProvider(adapter).asNative().create())
    .singleton()
    .disposer((timeProvider) => timeProvider.dispose()),
  reminders: asClass(ReminderService),
});
```

A unit test passes the manual clock the same way:
`new ReminderService({ timeProvider })`.
