[@solidora/time](../../index.md) / [deterministic](../index.md) / IDeclaredArrangedTimeOptions

# Interface: IDeclaredArrangedTimeOptions\<TDate\>

`asArranged()`'s options once a time is declared, which its callback must return.

## Extends

- [`IArrangedTimeSetter`](IArrangedTimeSetter.md)\<`TDate`\>

## Type Parameters

### TDate

`TDate`

## Properties

### \[arrangeState\]?

> `readonly` `optional` **\[arrangeState\]?**: `"declared"`

Type-only mark: never set at runtime.

## Methods

### withFixedTime()

> **withFixedTime**(`time`): `IDeclaredArrangedTimeOptions`\<`TDate`\>

Every clock read returns `time`; scheduling a timer throws, as it would never fire.

#### Parameters

##### time

`string` \| `number` \| `TDate`

#### Returns

`IDeclaredArrangedTimeOptions`\<`TDate`\>

#### Throws

If `time` is invalid.

#### Inherited from

[`IArrangedTimeSetter`](IArrangedTimeSetter.md).[`withFixedTime`](IArrangedTimeSetter.md#withfixedtime)

***

### withTimeSequence()

> **withTimeSequence**(`times`, `options?`): `IDeclaredArrangedTimeOptions`\<`TDate`\>

Each clock read returns the next time of `times`, reached by default with a backward snap or a forward flow.

#### Parameters

##### times

readonly [`TimeSequenceItem`](../type-aliases/TimeSequenceItem.md)\<`TDate`\>[]

##### options?

[`ITimeSequenceOptions`](ITimeSequenceOptions.md)

#### Returns

`IDeclaredArrangedTimeOptions`\<`TDate`\>

#### Throws

If `times` is empty while `whenExhausted` is `"cycle"` or `"repeatLast"`, or `pausedFromDepth` is neither a positive integer nor `Infinity`.

#### Throws

If `whenExhausted` is unknown.

#### Throws

If a time is invalid, or a step flows or sleeps backward.

#### Inherited from

[`IArrangedTimeSetter`](IArrangedTimeSetter.md).[`withTimeSequence`](IArrangedTimeSetter.md#withtimesequence)
