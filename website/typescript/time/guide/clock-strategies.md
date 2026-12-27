# Clock Strategies — Overview

Every strategy produces the same `ITimeProvider<TDate>` shape. Only how
`clock.utcNow()`/`clock.localNow()` compute "now", and how timers fire, change.
The native clock comes from `createTimeProvider(adapter)` in `@solidora/time`;
the fixed, manual and sequential clocks come from the same call in
`@solidora/time/deterministic`. See [Mental Model](/typescript/time/guide/mental-model)
for why they're split.

| Strategy | Built with | "now" comes from | Timers fire | Typical use |
| --- | --- | --- | --- | --- |
| [Native](/typescript/time/guide/system-clock) | `asNative()` | the host's real clock | asynchronously, via real native timers | Production |
| [Fixed](/typescript/time/guide/fixed-clock) | `asArranged()`, `withFixedTime()` | a single instant, forever | scheduling one throws | Tests on a single instant |
| [Sequential](/typescript/time/guide/sequential-clock) | `asArranged()`, `withTimeSequence()` | the next instant of a declared list | synchronously, in-line, as instants are read | Tests asserting on changing timestamps |
| [Manual](/typescript/time/guide/manual-clock) | `asManual()` | wherever `moveBy()` or `moveTo()` left it | synchronously, in-line, when a move makes them due | Simulations, timer and retry logic tests |

```ts
// production
import { createTimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-temporal";

createTimeProvider(adapter).asNative().create();
```

```ts
// tests
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-temporal";

createTimeProvider(adapter)
  .asArranged((arrange) => arrange.withFixedTime("2026-01-01T00:00Z"))
  .create();
createTimeProvider(adapter)
  .asArranged((arrange) => arrange.withTimeSequence(["2026-01-01T00:01Z", "2026-01-01T00:02Z"]))
  .create();
createTimeProvider(adapter)
  .asManual((manual) => manual.withInitialTime("2026-01-01T00:00Z"))
  .create();
```

Picking a mode is required: `create()` only exists after `asNative()`,
`asArranged()` or `asManual()`. A mode that needs inputs takes a function that
sets them and returns the result.

After the mode, every builder of a timezone-aware adapter accepts
`.withTimezone(tz)`, `.withHostTimezone()` and `.withDefaultTimezone()`. See
[Timezones & Local Time](/typescript/time/guide/timezones).
