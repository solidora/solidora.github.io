[@solidora/time](../../index.md) / [index](../index.md) / ITimings

# Interface: ITimings

Records marks and measures on the monotonic clock.

## Methods

### clear()

> **clear**(`filter?`): `void`

Removes matching entries.

#### Parameters

##### filter?

[`ITimingsFilter`](ITimingsFilter.md)

#### Returns

`void`

***

### entries()

> **entries**(`filter?`): readonly [`ITimingEntry`](ITimingEntry.md)[]

Returns matching entries in record order.

#### Parameters

##### filter?

[`ITimingsFilter`](ITimingsFilter.md)

#### Returns

readonly [`ITimingEntry`](ITimingEntry.md)[]

***

### mark()

> **mark**(`name`, `options?`): [`ITimingMark`](ITimingMark.md)

Records a named instant.

#### Parameters

##### name

`string`

##### options?

[`ITimingMarkOptions`](ITimingMarkOptions.md)

#### Returns

[`ITimingMark`](ITimingMark.md)

***

### measure()

> **measure**(`name`, `options?`): [`ITimingMeasure`](ITimingMeasure.md)

Records a named timespan; without options, origin→now.

#### Parameters

##### name

`string`

##### options?

[`ITimingMeasureOptions`](ITimingMeasureOptions.md)

#### Returns

[`ITimingMeasure`](ITimingMeasure.md)

#### Throws

If a mark is missing or the options are invalid.
