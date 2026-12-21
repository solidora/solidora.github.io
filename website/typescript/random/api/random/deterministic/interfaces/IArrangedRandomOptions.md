[@solidora/random](../../index.md) / [deterministic](../index.md) / IArrangedRandomOptions

# Interface: IArrangedRandomOptions\<TRoles\>

Declares the roles of an arranged random provider, from the values you give. A
`withFixed<Role>()` method returns its value on every call. A `with<Role>Sequence()` method
returns its values in order, then throws a `RangeError` unless `whenExhausted` says to `"cycle"` or
`"repeatLast"`. Fixed and sequenced roles mix freely, and the last call for a role wins.
Each call checks its value against its arguments, and throws a `RangeError` if the system
provider could not return it.

## Type Parameters

### TRoles

`TRoles` = `unknown`

## Properties

### \[declaredRoles\]?

> `readonly` `optional` **\[declaredRoles\]?**: `TRoles`

Type-only mark of the declared roles: never set at runtime.

## Methods

### withFixedGeneratedValue()

> **withFixedGeneratedValue**(`value`): `IArrangedRandomOptions`\<`TRoles` & [`IRandomNumberGenerator`](../../index/interfaces/IRandomNumberGenerator.md)\>

Declares `generate()`: the number must lie in the call's range.

#### Parameters

##### value

`number`

#### Returns

`IArrangedRandomOptions`\<`TRoles` & [`IRandomNumberGenerator`](../../index/interfaces/IRandomNumberGenerator.md)\>

***

### withFixedHappensOutcome()

> **withFixedHappensOutcome**(`outcome`): `IArrangedRandomOptions`\<`TRoles` & [`IRandomEventDecider`](../../index/interfaces/IRandomEventDecider.md)\>

Declares `happens()`: `true` needs chances above 0, `false` chances below certainty.

#### Parameters

##### outcome

`boolean`

#### Returns

`IArrangedRandomOptions`\<`TRoles` & [`IRandomEventDecider`](../../index/interfaces/IRandomEventDecider.md)\>

***

### withFixedManyGeneratedValues()

> **withFixedManyGeneratedValues**(`values`): `IArrangedRandomOptions`\<`TRoles` & [`IRandomManyNumberGenerator`](../../index/interfaces/IRandomManyNumberGenerator.md)\>

Declares `generateMany()`: the list must hold `count` numbers, each in the call's range,
all different when `distinct` is `true`.

#### Parameters

##### values

readonly `number`[]

#### Returns

`IArrangedRandomOptions`\<`TRoles` & [`IRandomManyNumberGenerator`](../../index/interfaces/IRandomManyNumberGenerator.md)\>

***

### withFixedManyPickedIndexes()

> **withFixedManyPickedIndexes**(`indexes`): `IArrangedRandomOptions`\<`TRoles` & [`IRandomManyPicker`](../../index/interfaces/IRandomManyPicker.md)\>

Declares `pickMany()` with indexes into `from`: `count` of them, each with chances above 0
if weighted, all different when `distinct` is `true`.

#### Parameters

##### indexes

readonly `number`[]

#### Returns

`IArrangedRandomOptions`\<`TRoles` & [`IRandomManyPicker`](../../index/interfaces/IRandomManyPicker.md)\>

***

### withFixedPickedIndex()

> **withFixedPickedIndex**(`index`): `IArrangedRandomOptions`\<`TRoles` & [`IRandomPicker`](../../index/interfaces/IRandomPicker.md)\>

Declares `pick()`: the index must exist in `from`, with chances above 0 if weighted.

#### Parameters

##### index

`number`

#### Returns

`IArrangedRandomOptions`\<`TRoles` & [`IRandomPicker`](../../index/interfaces/IRandomPicker.md)\>

***

### withFixedShuffleOrder()

> **withFixedShuffleOrder**(`order`): `IArrangedRandomOptions`\<`TRoles` & [`IRandomShuffler`](../../index/interfaces/IRandomShuffler.md)\>

Declares `shuffle()` and `toShuffled()` with the source index of each item, e.g. `[2, 0, 1]`.
The order must have as many indexes as `from` has items.

#### Parameters

##### order

readonly `number`[]

#### Returns

`IArrangedRandomOptions`\<`TRoles` & [`IRandomShuffler`](../../index/interfaces/IRandomShuffler.md)\>

***

### withGeneratedValueSequence()

> **withGeneratedValueSequence**(`values`, `options?`): `IArrangedRandomOptions`\<`TRoles` & [`IRandomNumberGenerator`](../../index/interfaces/IRandomNumberGenerator.md)\>

Declares `generate()`: each number must lie in the range of the call that returns it.

#### Parameters

##### values

readonly `number`[]

##### options?

`any`

#### Returns

`IArrangedRandomOptions`\<`TRoles` & [`IRandomNumberGenerator`](../../index/interfaces/IRandomNumberGenerator.md)\>

***

### withHappensOutcomeSequence()

> **withHappensOutcomeSequence**(`outcomes`, `options?`): `IArrangedRandomOptions`\<`TRoles` & [`IRandomEventDecider`](../../index/interfaces/IRandomEventDecider.md)\>

Declares `happens()`: `true` needs chances above 0, `false` chances below certainty.

#### Parameters

##### outcomes

readonly `boolean`[]

##### options?

`any`

#### Returns

`IArrangedRandomOptions`\<`TRoles` & [`IRandomEventDecider`](../../index/interfaces/IRandomEventDecider.md)\>

***

### withManyGeneratedValuesSequence()

> **withManyGeneratedValuesSequence**(`lists`, `options?`): `IArrangedRandomOptions`\<`TRoles` & [`IRandomManyNumberGenerator`](../../index/interfaces/IRandomManyNumberGenerator.md)\>

Declares `generateMany()`, one list per call: each list must hold `count` numbers in the
range of its call, all different when `distinct` is `true`.

#### Parameters

##### lists

readonly (readonly `number`[])[]

##### options?

`any`

#### Returns

`IArrangedRandomOptions`\<`TRoles` & [`IRandomManyNumberGenerator`](../../index/interfaces/IRandomManyNumberGenerator.md)\>

***

### withManyPickedIndexesSequence()

> **withManyPickedIndexesSequence**(`lists`, `options?`): `IArrangedRandomOptions`\<`TRoles` & [`IRandomManyPicker`](../../index/interfaces/IRandomManyPicker.md)\>

Declares `pickMany()`, one list of indexes into `from` per call: `count` of them, each with
chances above 0 if weighted, all different when `distinct` is `true`.

#### Parameters

##### lists

readonly (readonly `number`[])[]

##### options?

`any`

#### Returns

`IArrangedRandomOptions`\<`TRoles` & [`IRandomManyPicker`](../../index/interfaces/IRandomManyPicker.md)\>

***

### withPickedIndexSequence()

> **withPickedIndexSequence**(`indexes`, `options?`): `IArrangedRandomOptions`\<`TRoles` & [`IRandomPicker`](../../index/interfaces/IRandomPicker.md)\>

Declares `pick()`: each index must exist in `from`, with chances above 0 if weighted.

#### Parameters

##### indexes

readonly `number`[]

##### options?

`any`

#### Returns

`IArrangedRandomOptions`\<`TRoles` & [`IRandomPicker`](../../index/interfaces/IRandomPicker.md)\>

***

### withShuffleOrderSequence()

> **withShuffleOrderSequence**(`orders`, `options?`): `IArrangedRandomOptions`\<`TRoles` & [`IRandomShuffler`](../../index/interfaces/IRandomShuffler.md)\>

Declares `shuffle()` and `toShuffled()`, which take turns on the same orders. Each order
lists the source index of each item, e.g. `[2, 0, 1]`, and must match the length of `from`.

#### Parameters

##### orders

readonly (readonly `number`[])[]

##### options?

`any`

#### Returns

`IArrangedRandomOptions`\<`TRoles` & [`IRandomShuffler`](../../index/interfaces/IRandomShuffler.md)\>
