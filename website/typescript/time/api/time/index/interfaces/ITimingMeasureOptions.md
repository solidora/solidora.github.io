[@solidora/time](../../index.md) / [index](../index.md) / ITimingMeasureOptions

# Interface: ITimingMeasureOptions

Options for [ITimings.measure](ITimings.md#measure).

## Properties

### detail?

> `optional` **detail?**: `unknown`

Measure metadata.

***

### duration?

> `optional` **duration?**: [`DurationMilliseconds`](../type-aliases/DurationMilliseconds.md)

Overrides the calculated duration.

***

### end?

> `optional` **end?**: `string` \| [`MonotonicMilliseconds`](../type-aliases/MonotonicMilliseconds.md)

End mark/time; defaults to [IMonotonicClock.monotonicNow](IClock.md#monotonicnow).

***

### start?

> `optional` **start?**: `string` \| [`MonotonicMilliseconds`](../type-aliases/MonotonicMilliseconds.md)

Start mark/time; defaults to the monotonic origin.
