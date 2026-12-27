# With TypeDI

This example registers the time provider as a singleton with TypeDI, through a
factory whose value the container keeps.

You may want to dispose the time provider when the container shuts down, so
its pending timers do not run once shutdown has started. TypeDI never calls
`dispose()`, so call it yourself:

```ts
import { Container, Inject, Service, Token } from "typedi";
import { createTimeProvider, type ITimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-temporal";

export const TIME_PROVIDER = new Token<ITimeProvider<Temporal.ZonedDateTime>>("TimeProvider");

@Service()
export class ReminderService {
  constructor(
    @Inject(TIME_PROVIDER) private readonly timeProvider: ITimeProvider<Temporal.ZonedDateTime>,
  ) {}
  // ...
}

Container.set({
  id: TIME_PROVIDER,
  factory: () => createTimeProvider(adapter).asNative().create(),
});

// on shutdown
Container.get(TIME_PROVIDER).dispose();
```
