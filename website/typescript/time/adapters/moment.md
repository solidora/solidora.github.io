# @solidora/time-adapter-moment ([v0.3.0-typescript](https://github.com/solidora/time-ts/tree/time-adapter-moment-v0.3.0))

[`@solidora/time-adapter-moment`](https://npmx.dev/package/@solidora/time-adapter-moment)

```bash
npm install @solidora/time @solidora/time-adapter-moment
```

```ts
// production
import { createTimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-moment";

const timeProvider = createTimeProvider(adapter).asNative().create();
timeProvider.clock.utcNow(); // moment.Moment, in UTC
```

```ts
// tests: same adapter, same date type
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-moment";

const timeProvider = createTimeProvider(adapter)
  .asArranged((arrange) => arrange.withFixedTime(0))
  .create();
```

- **Date type:** `moment.Moment`.
- **Peer dependency:** `moment`.
- **Timezone support:** UTC-only (`IUtcOnlyAdapter`, `IUtcOnlyTimeProvider`): plain
  Moment.js has no IANA timezone database bundled, so `clock` has no
  `localNow()`/`withTimezone()`/`hostTimezone()`.

Need real local time with Moment's API? Use
[Moment.js + moment-timezone](/typescript/time/adapters/moment-timezone) instead — same date
type, full timezone support.
