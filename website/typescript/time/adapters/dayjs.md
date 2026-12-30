# @solidora/time-adapter-dayjs ([v0.3.0-typescript](https://github.com/solidora/time-ts/tree/time-adapter-dayjs-v0.3.0))

[`@solidora/time-adapter-dayjs`](https://npmx.dev/package/@solidora/time-adapter-dayjs)

```bash
npm install @solidora/time @solidora/time-adapter-dayjs
```

```ts
// production
import { createTimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-dayjs";

const timeProvider = createTimeProvider(adapter)
  .asNative()
  .withTimezone("America/New_York")
  .create();

timeProvider.clock.utcNow(); // dayjs.Dayjs, in UTC
timeProvider.clock.localNow(); // dayjs.Dayjs, in America/New_York
```

```ts
// tests: same adapter, same date type
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-dayjs";

const timeProvider = createTimeProvider(adapter)
  .asArranged((arrange) => arrange.withFixedTime(0))
  .create();
```

- **Date type:** `dayjs.Dayjs`.
- **Peer dependency:** `dayjs` (the adapter itself extends it with
  `dayjs/plugin/utc` and `dayjs/plugin/timezone`).
- **Timezone support:** full (`IAdapter`, `ITimeProvider`), real IANA zones via
  `.withTimezone(...)`/`clock.localNow()`.

Pick this if your codebase already uses Day.js for its small footprint and
Moment-like API.
