[@solidora/time](../../index.md) / [index](../index.md) / DefaultCalendarScheme

# Class: DefaultCalendarScheme\<TDate\>

Default shared Gregorian/`Intl` [ICalendarScheme](../interfaces/ICalendarScheme.md).

## Type Parameters

### TDate

`TDate`

## Implements

- [`ICalendarScheme`](../interfaces/ICalendarScheme.md)\<`TDate`, [`DefaultCalendarSchemeMonthName`](../type-aliases/DefaultCalendarSchemeMonthName.md), [`DefaultCalendarSchemeWeekdayName`](../type-aliases/DefaultCalendarSchemeWeekdayName.md)\>

## Constructors

### Constructor

> **new DefaultCalendarScheme**\<`TDate`\>(`dates`): `DefaultCalendarScheme`\<`TDate`\>

#### Parameters

##### dates

[`ICalendarSchemeDates`](../interfaces/ICalendarSchemeDates.md)\<`TDate`\>

Converts between dates and timestamps: an adapter's date library.

#### Returns

`DefaultCalendarScheme`\<`TDate`\>

## Properties

### monthNames

> `readonly` **monthNames**: readonly (`"JAN"` \| `"FEB"` \| `"MAR"` \| `"APR"` \| `"MAY"` \| `"JUN"` \| `"JUL"` \| `"AUG"` \| `"SEP"` \| `"OCT"` \| `"NOV"` \| `"DEC"`)[]

Month names in calendar order.

#### Implementation of

[`ICalendarScheme`](../interfaces/ICalendarScheme.md).[`monthNames`](../interfaces/ICalendarScheme.md#monthnames)

***

### weekdayNames

> `readonly` **weekdayNames**: readonly (`"SUN"` \| `"MON"` \| `"TUE"` \| `"WED"` \| `"THU"` \| `"FRI"` \| `"SAT"`)[]

Weekday names in calendar order.

#### Implementation of

[`ICalendarScheme`](../interfaces/ICalendarScheme.md).[`weekdayNames`](../interfaces/ICalendarScheme.md#weekdaynames)

## Methods

### compose()

> **compose**(`fields`, `timezone`): `TDate`

Builds a `TDate` from calendar fields in `timezone`.

#### Parameters

##### fields

[`ComposableCalendarSchemeFields`](../type-aliases/ComposableCalendarSchemeFields.md)

##### timezone

`string`

#### Returns

`TDate`

#### Implementation of

[`ICalendarScheme`](../interfaces/ICalendarScheme.md).[`compose`](../interfaces/ICalendarScheme.md#compose)

***

### daysPerWeek()

> **daysPerWeek**(): `number`

Days per week; `7` for Gregorian.

#### Returns

`number`

#### Implementation of

[`ICalendarScheme`](../interfaces/ICalendarScheme.md).[`daysPerWeek`](../interfaces/ICalendarScheme.md#daysperweek)

***

### decompose()

> **decompose**(`date`, `timezone`): [`CalendarSchemeFields`](../interfaces/CalendarSchemeFields.md)

Decomposes `date` into calendar fields.

#### Parameters

##### date

`TDate`

##### timezone

`string`

#### Returns

[`CalendarSchemeFields`](../interfaces/CalendarSchemeFields.md)

#### Implementation of

[`ICalendarScheme`](../interfaces/ICalendarScheme.md).[`decompose`](../interfaces/ICalendarScheme.md#decompose)

***

### fromTimestamp()

> **fromTimestamp**(`timestampMs`): `TDate`

Converts epoch milliseconds to `TDate`.

#### Parameters

##### timestampMs

[`EpochMilliseconds`](../type-aliases/EpochMilliseconds.md)

#### Returns

`TDate`

#### Implementation of

[`ICalendarScheme`](../interfaces/ICalendarScheme.md).[`fromTimestamp`](../interfaces/ICalendarScheme.md#fromtimestamp)

***

### hoursPerDay()

> **hoursPerDay**(): `number`

Hours per day; `24` for Gregorian.

#### Returns

`number`

#### Implementation of

[`ICalendarScheme`](../interfaces/ICalendarScheme.md).[`hoursPerDay`](../interfaces/ICalendarScheme.md#hoursperday)

***

### maxDayOfMonth()

> **maxDayOfMonth**(): `number`

Maximum day-of-month; `31` for Gregorian.

#### Returns

`number`

#### Implementation of

[`ICalendarScheme`](../interfaces/ICalendarScheme.md).[`maxDayOfMonth`](../interfaces/ICalendarScheme.md#maxdayofmonth)

***

### minutesPerHour()

> **minutesPerHour**(): `number`

Minutes per hour; `60` for Gregorian.

#### Returns

`number`

#### Implementation of

[`ICalendarScheme`](../interfaces/ICalendarScheme.md).[`minutesPerHour`](../interfaces/ICalendarScheme.md#minutesperhour)

***

### monthsPerYear()

> **monthsPerYear**(): `number`

Months per year; `12` for Gregorian.

#### Returns

`number`

#### Implementation of

[`ICalendarScheme`](../interfaces/ICalendarScheme.md).[`monthsPerYear`](../interfaces/ICalendarScheme.md#monthsperyear)

***

### normalize()

> **normalize**(`fields`): [`CalendarSchemeFields`](../interfaces/CalendarSchemeFields.md)

Normalizes calendar fields.

#### Parameters

##### fields

[`ComposableCalendarSchemeFields`](../type-aliases/ComposableCalendarSchemeFields.md)

#### Returns

[`CalendarSchemeFields`](../interfaces/CalendarSchemeFields.md)

#### Implementation of

[`ICalendarScheme`](../interfaces/ICalendarScheme.md).[`normalize`](../interfaces/ICalendarScheme.md#normalize)

***

### toTimestamp()

> **toTimestamp**(`date`): [`EpochMilliseconds`](../type-aliases/EpochMilliseconds.md)

Converts `date` to epoch milliseconds.

#### Parameters

##### date

`TDate`

#### Returns

[`EpochMilliseconds`](../type-aliases/EpochMilliseconds.md)

#### Implementation of

[`ICalendarScheme`](../interfaces/ICalendarScheme.md).[`toTimestamp`](../interfaces/ICalendarScheme.md#totimestamp)
