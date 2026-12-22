# Writing a Custom Adapter

An adapter is data: a plain object of functions describing your date library.
Pass it to `defineAdapter()`, or to `defineUtcOnlyAdapter()` when the library
can't represent an arbitrary IANA timezone. `@solidora/time` owns everything
else: the monotonic clock, the timers and the clock strategies.

The same adapter serves `createTimeProvider` from `@solidora/time` and from
`@solidora/time/deterministic`.

## A UTC-only adapter

```ts
import {
  defineUtcOnlyAdapter,
  TimeInputValidator,
  toInstant,
  type IUtcDateLibrary,
} from "@solidora/time";
import { MyDate } from "my-date-library";

const library: IUtcDateLibrary<MyDate> = {
  utcNow: () => MyDate.now(),
  timestampNow: () => toInstant({ milliseconds: Date.now() }),
  utcFromTimestamp: (timestamp) => MyDate.fromMilliseconds(timestamp),
  toTimestamp: (time) => {
    TimeInputValidator.assertValid(time);
    return toInstant({ milliseconds: MyDate.parse(time).toMilliseconds() });
  },
  addYears: (time, years) => time.plus({ years }),
  addMonths: (time, months) => time.plus({ months }),
};

export const adapter = defineUtcOnlyAdapter(library);
```

| Member | Returns |
| --- | --- |
| `utcNow()` | the current UTC time |
| `timestampNow()` | the current time as epoch milliseconds; called the most, so keep it direct |
| `utcFromTimestamp(timestamp)` | the UTC date at `timestamp` |
| `toTimestamp(time)` | the epoch milliseconds of a string, a number or a date |
| `addYears(time, years)`, `addMonths(time, months)` | `time` moved by calendar years or months |

A function must never mutate the date it is given. `defineAdapter()` and
`defineUtcOnlyAdapter()` throw a `TypeError` when a member is missing.

## A timezone-aware adapter

Add the two local members and use `defineAdapter()`. That is what gives the
builder its `withTimezone()` and the clock its `localNow()`:

```ts
import { defineAdapter, type IDateLibrary } from "@solidora/time";

const zonedLibrary: IDateLibrary<MyDate> = {
  ...library,
  localNow: (timezone) => MyDate.now().inZone(timezone),
  localFromTimestamp: (timezone, timestamp) => MyDate.fromMilliseconds(timestamp).inZone(timezone),
};

export const adapter = defineAdapter(zonedLibrary);
```

Both throw when the timezone is unknown.

## Validating inputs

`toTimestamp()` receives whatever a caller passed to `convertToUtc()`,
`withFixedTime()` and friends, so it has to reject nonsense.
`TimeInputValidator` has the guards the built-in adapters use:

- **`assertValid(time)`** throws on `undefined`, `null`, `NaN` and blank strings.
- **`throwInvalidTimeValue(time)`** throws the same error, for when
  your own parsing rejects a value the generic guard accepts.
- **`throwInvalidTimezone(timezone)`** is the equivalent for a timezone.

## Calendar scheme

`calendarScheme` is the one optional member. [Cron schedules](/typescript/time/addons/cron)
use it to turn wall-clock fields into dates. Without it, the adapter gets
`DefaultCalendarScheme`: the Gregorian calendar with the host's `Intl` timezone data.

Provide one to resolve wall-clock times against your library's own timezone
data, or to describe another calendar. The simplest way is to extend
`DefaultCalendarScheme` and override only what differs, as
`@solidora/time-adapter-moment-timezone` does with `decompose` and `compose`:

```ts
import {
  DefaultCalendarScheme,
  type CalendarSchemeFields,
  type ComposableCalendarSchemeFields,
  type TimezoneDefinition,
} from "@solidora/time";

class MyCalendarScheme extends DefaultCalendarScheme<MyDate> {
  override decompose(date: MyDate, timezone: TimezoneDefinition): CalendarSchemeFields {
    return date.inZone(timezone).fields();
  }

  override compose(fields: ComposableCalendarSchemeFields, timezone: TimezoneDefinition): MyDate {
    return MyDate.fromFields(fields, timezone);
  }
}

export const adapter = defineAdapter({
  ...zonedLibrary,
  calendarScheme: new MyCalendarScheme(zonedLibrary),
});
```

`ICalendarScheme<TDate>` also describes the unit sizes (`monthsPerYear()`,
`daysPerWeek()`...) and the month and weekday names cron accepts, which is what
lets a non-Gregorian calendar work. Three members carry rules to follow precisely:

- **`normalize(fields)`** carries out-of-range input (minute 65, month 13) the way
  `new Date(...)` rolls over. It is pure field arithmetic, unrelated to
  any timezone. Don't route it through a library that rejects such input.
- **`decompose(date, timezone)`** returns the wall-clock fields seen in `timezone`.
- **`compose(fields, timezone)`** builds a date from fields already in range, and is
  the single place where DST ambiguity resolves. The default sends a
  spring-forward gap to the first instant past it and a fall-back overlap to the
  earlier of the two. Match that unless your library deliberately differs.

`CalendarSchemeFields` holds `year`, `month`, `day`, `hour`, `minute` and
`weekday`. `ComposableCalendarSchemeFields` is the same without `weekday`, which
the calendar derives. `CalendarSchemeFieldsHelper` has `toComposable(fields)`,
which drops the weekday, and `equals(a, b)`, which ignores it.

For complete examples, read the built-in adapters in
[`packages/`](https://github.com/solidora/time-ts/tree/main/packages):
`adapter-native` is the shortest UTC-only one and `adapter-dayjs` the shortest
timezone-aware one.
