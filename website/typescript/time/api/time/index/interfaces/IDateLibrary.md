[@solidora/time](../../index.md) / [index](../index.md) / IDateLibrary

# Interface: IDateLibrary\<TDate\>

A timezone-aware date library: [IUtcDateLibrary](IUtcDateLibrary.md) plus local time. Pass it to [defineAdapter](../functions/defineAdapter.md).

## Extends

- [`IUtcDateLibrary`](IUtcDateLibrary.md)\<`TDate`\>

## Type Parameters

### TDate

`TDate`

## Properties

### calendarScheme?

> `readonly` `optional` **calendarScheme?**: [`ICalendarScheme`](ICalendarScheme.md)\<`TDate`, `"JAN"` \| `"FEB"` \| `"MAR"` \| `"APR"` \| `"MAY"` \| `"JUN"` \| `"JUL"` \| `"AUG"` \| `"SEP"` \| `"OCT"` \| `"NOV"` \| `"DEC"`, `"SUN"` \| `"MON"` \| `"TUE"` \| `"WED"` \| `"THU"` \| `"FRI"` \| `"SAT"`\>

The library's [ICalendarScheme](ICalendarScheme.md); [DefaultCalendarScheme](../classes/DefaultCalendarScheme.md) when omitted.

#### Inherited from

[`IUtcDateLibrary`](IUtcDateLibrary.md).[`calendarScheme`](IUtcDateLibrary.md#calendarscheme)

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

#### Inherited from

[`IUtcDateLibrary`](IUtcDateLibrary.md).[`addMonths`](IUtcDateLibrary.md#addmonths)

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

#### Inherited from

[`IUtcDateLibrary`](IUtcDateLibrary.md).[`addYears`](IUtcDateLibrary.md#addyears)

***

### localFromTimestamp()

> **localFromTimestamp**(`timezone`, `timestamp`): `TDate`

Returns the date at `timestamp` in `timezone`.

#### Parameters

##### timezone

`string`

##### timestamp

[`EpochMilliseconds`](../type-aliases/EpochMilliseconds.md)

#### Returns

`TDate`

#### Throws

If `timezone` is unknown.

***

### localNow()

> **localNow**(`timezone`): `TDate`

Returns the current time in `timezone`.

#### Parameters

##### timezone

`string`

#### Returns

`TDate`

#### Throws

If `timezone` is unknown.

***

### timestampNow()

> **timestampNow**(): [`EpochMilliseconds`](../type-aliases/EpochMilliseconds.md)

Returns the current time as epoch milliseconds; the hot path, keep it direct.

#### Returns

[`EpochMilliseconds`](../type-aliases/EpochMilliseconds.md)

#### Inherited from

[`IUtcDateLibrary`](IUtcDateLibrary.md).[`timestampNow`](IUtcDateLibrary.md#timestampnow)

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

#### Inherited from

[`IUtcDateLibrary`](IUtcDateLibrary.md).[`toTimestamp`](IUtcDateLibrary.md#totimestamp)

***

### utcFromTimestamp()

> **utcFromTimestamp**(`timestamp`): `TDate`

Returns the UTC date at `timestamp`.

#### Parameters

##### timestamp

[`EpochMilliseconds`](../type-aliases/EpochMilliseconds.md)

#### Returns

`TDate`

#### Inherited from

[`IUtcDateLibrary`](IUtcDateLibrary.md).[`utcFromTimestamp`](IUtcDateLibrary.md#utcfromtimestamp)

***

### utcNow()

> **utcNow**(): `TDate`

Returns the current UTC time.

#### Returns

`TDate`

#### Inherited from

[`IUtcDateLibrary`](IUtcDateLibrary.md).[`utcNow`](IUtcDateLibrary.md#utcnow)
