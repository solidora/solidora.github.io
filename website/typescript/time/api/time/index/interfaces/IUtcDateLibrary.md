[@solidora/time](../../index.md) / [index](../index.md) / IUtcDateLibrary

# Interface: IUtcDateLibrary\<TDate\>

What a UTC-only date library provides to @solidora/time: its wall clock and conversions.
The `utc`/`local` prefix tells the date returned; `FromTimestamp` what goes in.
Pass it to [defineUtcOnlyAdapter](../functions/defineUtcOnlyAdapter.md).

## Extended by

- [`IDateLibrary`](IDateLibrary.md)

## Type Parameters

### TDate

`TDate`

## Properties

### calendarScheme?

> `readonly` `optional` **calendarScheme?**: [`ICalendarScheme`](ICalendarScheme.md)\<`TDate`, `"JAN"` \| `"FEB"` \| `"MAR"` \| `"APR"` \| `"MAY"` \| `"JUN"` \| `"JUL"` \| `"AUG"` \| `"SEP"` \| `"OCT"` \| `"NOV"` \| `"DEC"`, `"SUN"` \| `"MON"` \| `"TUE"` \| `"WED"` \| `"THU"` \| `"FRI"` \| `"SAT"`\>

The library's [ICalendarScheme](ICalendarScheme.md); [DefaultCalendarScheme](../classes/DefaultCalendarScheme.md) when omitted.

## Methods

### addMonths()

> **addMonths**(`time`, `months`): `TDate`

Returns `time` moved by `months` (calendar months).

#### Parameters

##### time

`TDate`

##### months

`number`

#### Returns

`TDate`

***

### addYears()

> **addYears**(`time`, `years`): `TDate`

Returns `time` moved by `years` (calendar years).

#### Parameters

##### time

`TDate`

##### years

`number`

#### Returns

`TDate`

***

### timestampNow()

> **timestampNow**(): [`EpochMilliseconds`](../type-aliases/EpochMilliseconds.md)

Returns the current time as epoch milliseconds; the hot path, keep it direct.

#### Returns

[`EpochMilliseconds`](../type-aliases/EpochMilliseconds.md)

***

### toTimestamp()

> **toTimestamp**(`time`): [`EpochMilliseconds`](../type-aliases/EpochMilliseconds.md)

Converts `time` to epoch milliseconds.

#### Parameters

##### time

`string` \| `number` \| `TDate`

#### Returns

[`EpochMilliseconds`](../type-aliases/EpochMilliseconds.md)

#### Throws

If `time` is not a valid time for this library.

***

### utcFromTimestamp()

> **utcFromTimestamp**(`timestamp`): `TDate`

Returns the UTC date at `timestamp`.

#### Parameters

##### timestamp

[`EpochMilliseconds`](../type-aliases/EpochMilliseconds.md)

#### Returns

`TDate`

***

### utcNow()

> **utcNow**(): `TDate`

Returns the current UTC time.

#### Returns

`TDate`
