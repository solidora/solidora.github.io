# Fixed Clock

Always returns the same instant, no matter how many times you read it. Declare
it with `withFixedTime()` inside `asArranged()`, from
`@solidora/time/deterministic`.

```ts
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-temporal";

const timeProvider = createTimeProvider(adapter)
  .asArranged((arrange) => arrange.withFixedTime("2026-01-01T00:00:00.000Z"))
  .create();

timeProvider.clock.utcNow(); // always 2026-01-01T00:00:00.000Z
timeProvider.clock.utcNow(); // still 2026-01-01T00:00:00.000Z
```

Use it for tests that assert on a single, deterministic instant and don't
exercise timers at all, such as "the record's `createdAt` equals
`clock.utcNow()` at creation time".

::: warning Scheduling a timer throws
Time never moves here, so a timer would never fire. `once()`, `every()`,
`recurring()` and `wait()` throw instead, also when the
[cron](/typescript/time/addons/cron), [ETA](/typescript/time/addons/eta) or
[compat](/typescript/time/addons/compat) addon schedules them. If the code under
test needs timers, use a [manual](/typescript/time/guide/manual-clock) or
[sequential](/typescript/time/guide/sequential-clock) clock. Microtasks still work.
:::
