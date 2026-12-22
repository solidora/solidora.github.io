[@solidora/time](../../index.md) / [deterministic](../index.md) / IArrangedTimeSetter

# Interface: IArrangedTimeSetter\<TDate\>

Declares the times an arranged clock returns, inside `asArranged()`; the last declaration wins.

## Extended by

- [`IArrangedTimeOptions`](IArrangedTimeOptions.md)
- [`IDeclaredArrangedTimeOptions`](IDeclaredArrangedTimeOptions.md)

## Type Parameters

### TDate

`TDate`

## Methods

### withFixedTime()

> **withFixedTime**(`time`): [`IDeclaredArrangedTimeOptions`](IDeclaredArrangedTimeOptions.md)\<`TDate`\>

Every clock read returns `time`; scheduling a timer throws, as it would never fire.

#### Parameters

##### time

`string` \| `number` \| `TDate`

#### Returns

[`IDeclaredArrangedTimeOptions`](IDeclaredArrangedTimeOptions.md)\<`TDate`\>

#### Throws

If `time` is invalid.

***

### withTimeSequence()

> **withTimeSequence**(`times`, `options?`): [`IDeclaredArrangedTimeOptions`](IDeclaredArrangedTimeOptions.md)\<`TDate`\>

Each clock read returns the next time of `times`, reached by default with a backward snap or a forward flow.

#### Parameters

##### times

readonly [`TimeSequenceItem`](../type-aliases/TimeSequenceItem.md)\<`TDate`\>[]

##### options?

[`ITimeSequenceOptions`](ITimeSequenceOptions.md)

#### Returns

[`IDeclaredArrangedTimeOptions`](IDeclaredArrangedTimeOptions.md)\<`TDate`\>

#### Throws

If `times` is empty while `whenExhausted` is `"cycle"` or `"repeatLast"`, or `pausedFromDepth` is neither a positive integer nor `Infinity`.

#### Throws

If `whenExhausted` is unknown.

#### Throws

If a time is invalid, or a step flows or sleeps backward.
