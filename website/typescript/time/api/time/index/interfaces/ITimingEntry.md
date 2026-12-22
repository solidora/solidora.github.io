[@solidora/time](../../index.md) / [index](../index.md) / ITimingEntry

# Interface: ITimingEntry

A mark or measure recorded by [ITimings](ITimings.md).

## Extended by

- [`ITimingMark`](ITimingMark.md)
- [`ITimingMeasure`](ITimingMeasure.md)

## Properties

### detail

> `readonly` **detail**: `unknown`

The entry metadata, or `null`.

***

### duration

> `readonly` **duration**: [`DurationMilliseconds`](../type-aliases/DurationMilliseconds.md)

The duration in milliseconds; `0` for marks.

***

### entryType

> `readonly` **entryType**: [`TimingKind`](../type-aliases/TimingKind.md)

The entry kind.

***

### name

> `readonly` **name**: `string`

The entry name.

***

### startTime

> `readonly` **startTime**: [`MonotonicMilliseconds`](../type-aliases/MonotonicMilliseconds.md)

The start time from [IMonotonicClock.monotonicOrigin](IClock.md#monotonicorigin).

## Methods

### toJSON()

> **toJSON**(): `unknown`

Returns the entry as a plain object.

#### Returns

`unknown`
