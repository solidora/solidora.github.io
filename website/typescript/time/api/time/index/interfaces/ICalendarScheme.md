[@solidora/time](../../index.md) / [index](../index.md) / ICalendarScheme

# Interface: ICalendarScheme\<TDate, TMonthName, TWeekdayName\>

Adapts an adapter calendar to calendar-consuming code.

## Type Parameters

### TDate

`TDate`

### TMonthName

`TMonthName` *extends* `string` = [`DefaultCalendarSchemeMonthName`](../type-aliases/DefaultCalendarSchemeMonthName.md)

### TWeekdayName

`TWeekdayName` *extends* `string` = [`DefaultCalendarSchemeWeekdayName`](../type-aliases/DefaultCalendarSchemeWeekdayName.md)

## Properties

### monthNames

> `readonly` **monthNames**: readonly `TMonthName`[]

Month names in calendar order.

***

### weekdayNames

> `readonly` **weekdayNames**: readonly `TWeekdayName`[]

Weekday names in calendar order.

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

***

### daysPerWeek()

> **daysPerWeek**(): `number`

Days per week; `7` for Gregorian.

#### Returns

`number`

***

### decompose()

> **decompose**(`date`, `timezone`): [`CalendarSchemeFields`](CalendarSchemeFields.md)

Decomposes `date` into calendar fields.

#### Parameters

##### date

`TDate`

##### timezone

`string`

#### Returns

[`CalendarSchemeFields`](CalendarSchemeFields.md)

***

### fromTimestamp()

> **fromTimestamp**(`timestampMs`): `TDate`

Converts epoch milliseconds to `TDate`.

#### Parameters

##### timestampMs

[`EpochMilliseconds`](../type-aliases/EpochMilliseconds.md)

#### Returns

`TDate`

***

### hoursPerDay()

> **hoursPerDay**(): `number`

Hours per day; `24` for Gregorian.

#### Returns

`number`

***

### maxDayOfMonth()

> **maxDayOfMonth**(): `number`

Maximum day-of-month; `31` for Gregorian.

#### Returns

`number`

***

### minutesPerHour()

> **minutesPerHour**(): `number`

Minutes per hour; `60` for Gregorian.

#### Returns

`number`

***

### monthsPerYear()

> **monthsPerYear**(): `number`

Months per year; `12` for Gregorian.

#### Returns

`number`

***

### normalize()

> **normalize**(`fields`): [`CalendarSchemeFields`](CalendarSchemeFields.md)

Normalizes calendar fields.

#### Parameters

##### fields

[`ComposableCalendarSchemeFields`](../type-aliases/ComposableCalendarSchemeFields.md)

#### Returns

[`CalendarSchemeFields`](CalendarSchemeFields.md)

***

### toTimestamp()

> **toTimestamp**(`date`): [`EpochMilliseconds`](../type-aliases/EpochMilliseconds.md)

Converts `date` to epoch milliseconds.

#### Parameters

##### date

`TDate`

#### Returns

[`EpochMilliseconds`](../type-aliases/EpochMilliseconds.md)
