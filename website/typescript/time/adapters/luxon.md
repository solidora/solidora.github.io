# @solidora/time-adapter-luxon ([v0.3.0-typescript](https://github.com/solidora/time-ts/tree/time-adapter-luxon-v0.3.0))

[`@solidora/time-adapter-luxon`](https://npmx.dev/package/@solidora/time-adapter-luxon)

```bash
npm install @solidora/time @solidora/time-adapter-luxon
```

```ts
// production
import { createTimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-luxon";

const timeProvider = createTimeProvider(adapter).asNative().withTimezone("Asia/Tokyo").create();

timeProvider.clock.utcNow(); // Luxon DateTime, in UTC
timeProvider.clock.localNow(); // Luxon DateTime, in Asia/Tokyo
```

```ts
// tests: same adapter, same date type
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-luxon";

const timeProvider = createTimeProvider(adapter)
  .asArranged((arrange) => arrange.withFixedTime(0))
  .create();
```

- **Date type:** Luxon's `DateTime`.
- **Peer dependency:** `luxon`.
- **Timezone support:** full (`IAdapter`, `ITimeProvider`), real IANA zones
  natively supported by Luxon.

Pick this if your codebase already uses Luxon for its immutable,
timezone-first API.
