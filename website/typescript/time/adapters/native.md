# @solidora/time-adapter-native ([v0.3.0-typescript](https://github.com/solidora/time-ts/tree/time-adapter-native-v0.3.0))

[`@solidora/time-adapter-native`](https://npmx.dev/package/@solidora/time-adapter-native)

```bash
npm install @solidora/time @solidora/time-adapter-native
```

```ts
// production
import { createTimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-native";

const timeProvider = createTimeProvider(adapter).asNative().create();
timeProvider.clock.utcNow(); // Date
```

```ts
// tests: same adapter, same date type
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-native";

const timeProvider = createTimeProvider(adapter)
  .asArranged((arrange) => arrange.withFixedTime(0))
  .create();
```

- **Date type:** the built-in `Date`.
- **Peer dependency:** none — works with plain JavaScript, no extra install.
- **Timezone support:** UTC-only (`IUtcOnlyAdapter`, `IUtcOnlyTimeProvider`): `clock`
  has no `localNow()`, `withTimezone()`, or `hostTimezone()`, because native
  `Date` has no IANA-timezone-aware representation.

The best default when your codebase has no other date library dependency
and doesn't need real local-time rendering.
