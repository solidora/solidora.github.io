[@solidora/time-addon-compat](../../index.md) / [index](../index.md) / ICompatPerformance

# Interface: ICompatPerformance

Native-shaped `performance` members backed by the time provider clock and timings.

## Properties

### timeOrigin

> `readonly` **timeOrigin**: `EpochMilliseconds`

Unix timestamp at the start of this performance timeline.

## Methods

### clearMarks()

> **clearMarks**(`name?`): `void`

Removes marks.

#### Parameters

##### name?

`string`

#### Returns

`void`

***

### clearMeasures()

> **clearMeasures**(`name?`): `void`

Removes measures.

#### Parameters

##### name?

`string`

#### Returns

`void`

***

### getEntries()

> **getEntries**(): readonly [`IPerformanceEntry`](IPerformanceEntry.md)[]

Returns performance entries.

#### Returns

readonly [`IPerformanceEntry`](IPerformanceEntry.md)[]

***

### getEntriesByName()

> **getEntriesByName**(`name`, `entryType?`): readonly [`IPerformanceEntry`](IPerformanceEntry.md)[]

Returns entries with the given name.

#### Parameters

##### name

`string`

##### entryType?

[`PerformanceEntryType`](../type-aliases/PerformanceEntryType.md)

#### Returns

readonly [`IPerformanceEntry`](IPerformanceEntry.md)[]

***

### getEntriesByType()

> **getEntriesByType**(`entryType`): readonly [`IPerformanceEntry`](IPerformanceEntry.md)[]

Returns entries of the given type.

#### Parameters

##### entryType

[`PerformanceEntryType`](../type-aliases/PerformanceEntryType.md)

#### Returns

readonly [`IPerformanceEntry`](IPerformanceEntry.md)[]

***

### mark()

> **mark**(`name`, `options?`): `ITimingMark`

Creates a timestamp marker.

#### Parameters

##### name

`string`

##### options?

`ITimingMarkOptions`

#### Returns

`ITimingMark`

***

### measure()

> **measure**(`name`, `startMarkOrOptions?`, `endMark?`): `ITimingMeasure`

Creates a measured duration.

#### Parameters

##### name

`string`

##### startMarkOrOptions?

`string` \| `ITimingMeasureOptions`

##### endMark?

`string`

#### Returns

`ITimingMeasure`

***

### now()

> **now**(): `MonotonicMilliseconds`

Returns milliseconds relative to [ICompatPerformance.timeOrigin](#timeorigin).

#### Returns

`MonotonicMilliseconds`
