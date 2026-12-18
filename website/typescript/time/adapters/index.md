# Adapters (Adapters) — Overview

An adapter adapts one date library to the `ITimeProvider` pipeline. Install
`@solidora/time` plus exactly one adapter — the one matching the date
type your codebase already uses.

| Adapter                                                | Date type                | Local timezone support          | Peer dependency                    | npm                                                                         |
| ------------------------------------------------------ | ------------------------ | ------------------------------- | ---------------------------------- | --------------------------------------------------------------------------- |
| [`adapter-native`](/typescript/time/adapters/native)                   | `Date`                   | UTC-only                        | none (built into JS)               | [npm](https://www.npmjs.com/package/@solidora/time-adapter-native)          |
| [`adapter-dayjs`](/typescript/time/adapters/dayjs)                     | `dayjs.Dayjs`            | ✓ (via `dayjs/plugin/timezone`) | `dayjs`                            | [npm](https://www.npmjs.com/package/@solidora/time-adapter-dayjs)           |
| [`adapter-luxon`](/typescript/time/adapters/luxon)                     | `DateTime` (Luxon)       | ✓                               | `luxon`                            | [npm](https://www.npmjs.com/package/@solidora/time-adapter-luxon)           |
| [`adapter-moment`](/typescript/time/adapters/moment)                   | `moment.Moment`          | UTC-only                        | `moment`                           | [npm](https://www.npmjs.com/package/@solidora/time-adapter-moment)          |
| [`adapter-moment-timezone`](/typescript/time/adapters/moment-timezone) | `moment.Moment`          | ✓ (via `moment-timezone`)       | `moment`, `moment-timezone`        | [npm](https://www.npmjs.com/package/@solidora/time-adapter-moment-timezone) |
| [`adapter-temporal`](/typescript/time/adapters/temporal)               | `Temporal.ZonedDateTime` | ✓                               | none (assumes a global `Temporal`) | [npm](https://www.npmjs.com/package/@solidora/time-adapter-temporal)        |

Every adapter exports a ready-to-use singleton named `adapter` — from two
entry points, mirroring `@solidora/time`'s own split (see
[Mental Model](/typescript/time/guide/mental-model)):

```ts
// production
import { createTimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-dayjs";

const timeProvider = createTimeProvider.for(adapter).create();
```

```ts
// tests
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-dayjs/deterministic";

const timeProvider = createTimeProvider.for(adapter).asFixed().withFixedTime(0).create();
```

`createTimeProvider.for(adapter)` returns a different (but structurally
similar) builder depending on whether the adapter `supportsLocalTime` —
that's what determines whether `.withTimezone(...)` and `clock.localNow()`
exist on the result. See [Timezones & Local Time](/typescript/time/guide/timezones).

Want to adapt a date library that isn't listed here? See
[Writing a Custom Adapter](/typescript/time/adapters/custom).
