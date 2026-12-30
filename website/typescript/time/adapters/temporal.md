# @solidora/time-adapter-temporal ([v0.3.0-typescript](https://github.com/solidora/time-ts/tree/time-adapter-temporal-v0.3.0))

[`@solidora/time-adapter-temporal`](https://npmx.dev/package/@solidora/time-adapter-temporal)

```bash
npm install @solidora/time @solidora/time-adapter-temporal
```

`adapter-temporal` uses the global `Temporal`. Node.js 26 ships it, and so do
[some browsers](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal#browser_compatibility).
Where it is missing, such as on Node.js 24 and earlier, add it once at the entry
point of your app and of your tests, for example with
[`@js-temporal/polyfill`](https://npmx.dev/package/@js-temporal/polyfill):

```ts
import { Temporal } from "@js-temporal/polyfill";
if (!("Temporal" in globalThis)) {
  (globalThis as { Temporal?: unknown }).Temporal = Temporal;
}
```

```ts
// production
import { createTimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-temporal";

const timeProvider = createTimeProvider(adapter)
  .asNative()
  .withTimezone("Australia/Sydney")
  .create();

timeProvider.clock.utcNow(); // Temporal.ZonedDateTime, in UTC
timeProvider.clock.localNow(); // Temporal.ZonedDateTime, in Australia/Sydney
```

```ts
// tests: same adapter, same date type
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-temporal";

const timeProvider = createTimeProvider(adapter)
  .asArranged((arrange) => arrange.withFixedTime(0))
  .create();
```

- **Date type:** `Temporal.ZonedDateTime`.
- **Peer dependency:** none declared — the global `Temporal` comes from the runtime
  or from a polyfill.
- **Timezone support:** full (`IAdapter`, `ITimeProvider`), real IANA zones,
  natively part of `Temporal.ZonedDateTime`.
