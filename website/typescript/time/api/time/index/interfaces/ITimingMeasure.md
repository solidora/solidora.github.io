[@solidora/time](../../index.md) / [index](../index.md) / ITimingMeasure

# Interface: ITimingMeasure

A named timespan recorded via [ITimings.measure](ITimings.md#measure).

## Extends

- [`ITimingEntry`](ITimingEntry.md)

## Properties

### detail

> `readonly` **detail**: `unknown`

The entry metadata, or `null`.

#### Inherited from

[`ITimingEntry`](ITimingEntry.md).[`detail`](ITimingEntry.md#detail)

***

### duration

> `readonly` **duration**: [`DurationMilliseconds`](../type-aliases/DurationMilliseconds.md)

The duration in milliseconds; `0` for marks.

#### Inherited from

[`ITimingEntry`](ITimingEntry.md).[`duration`](ITimingEntry.md#duration)

***

### entryType

> `readonly` **entryType**: `"measure"`

The entry kind.

#### Overrides

[`ITimingEntry`](ITimingEntry.md).[`entryType`](ITimingEntry.md#entrytype)

***

### name

> `readonly` **name**: `string`

The entry name.

#### Inherited from

[`ITimingEntry`](ITimingEntry.md).[`name`](ITimingEntry.md#name)

***

### startTime

> `readonly` **startTime**: [`MonotonicMilliseconds`](../type-aliases/MonotonicMilliseconds.md)

The start time from [IMonotonicClock.monotonicOrigin](IClock.md#monotonicorigin).

#### Inherited from

[`ITimingEntry`](ITimingEntry.md).[`startTime`](ITimingEntry.md#starttime)

## Methods

### toJSON()

> **toJSON**(): `unknown`

Returns the entry as a plain object.

#### Returns

`unknown`

#### Inherited from

[`ITimingEntry`](ITimingEntry.md).[`toJSON`](ITimingEntry.md#tojson)
