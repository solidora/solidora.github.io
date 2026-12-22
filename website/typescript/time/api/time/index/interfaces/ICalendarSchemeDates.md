[@solidora/time](../../index.md) / [index](../index.md) / ICalendarSchemeDates

# Interface: ICalendarSchemeDates\<TDate\>

The conversions a calendar scheme needs; any [IUtcDateLibrary](IUtcDateLibrary.md) has them.

## Type Parameters

### TDate

`TDate`

## Methods

### toTimestamp()

> **toTimestamp**(`date`): [`EpochMilliseconds`](../type-aliases/EpochMilliseconds.md)

Converts `date` to epoch milliseconds.

#### Parameters

##### date

`TDate`

#### Returns

[`EpochMilliseconds`](../type-aliases/EpochMilliseconds.md)

***

### utcFromTimestamp()

> **utcFromTimestamp**(`timestamp`): `TDate`

Returns the UTC date at `timestamp`.

#### Parameters

##### timestamp

[`EpochMilliseconds`](../type-aliases/EpochMilliseconds.md)

#### Returns

`TDate`
