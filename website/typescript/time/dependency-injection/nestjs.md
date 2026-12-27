# With NestJS

This example registers the time provider as a singleton with NestJS, through a
factory provider.

You may want to dispose the time provider when the container shuts down, so
its pending timers do not run once shutdown has started. Nest does not call
`dispose()` on a factory's value, so the module does it in `onModuleDestroy()`,
which runs on `app.close()`.

```ts
import { Inject, Injectable, Module, type OnModuleDestroy } from "@nestjs/common";
import { createTimeProvider, type ITimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-temporal";

export const TIME_PROVIDER = Symbol("TimeProvider");

@Injectable()
export class ReminderService {
  constructor(
    @Inject(TIME_PROVIDER) private readonly timeProvider: ITimeProvider<Temporal.ZonedDateTime>,
  ) {}
  // ...
}

@Module({
  providers: [
    { provide: TIME_PROVIDER, useFactory: () => createTimeProvider(adapter).asNative().create() },
    ReminderService,
  ],
})
export class AppModule implements OnModuleDestroy {
  constructor(
    @Inject(TIME_PROVIDER) private readonly timeProvider: ITimeProvider<Temporal.ZonedDateTime>,
  ) {}

  onModuleDestroy() {
    this.timeProvider.dispose();
  }
}
```
