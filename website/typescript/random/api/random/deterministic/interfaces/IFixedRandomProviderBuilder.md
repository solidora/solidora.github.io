[@solidora/random](../../index.md) / [deterministic](../index.md) / IFixedRandomProviderBuilder

# Interface: IFixedRandomProviderBuilder\<TRoles\>

Declares the roles of a fixed random provider: each role returns its value on every call.
Each call checks the value against its arguments, and throws a `RangeError` if the system
provider could not return it.

## Extended by

- [`IConfiguredFixedRandomProviderBuilder`](IConfiguredFixedRandomProviderBuilder.md)

## Type Parameters

### TRoles

`TRoles` = `unknown`

## Methods

### withGeneratedValue()

> **withGeneratedValue**(`value`): [`IConfiguredFixedRandomProviderBuilder`](IConfiguredFixedRandomProviderBuilder.md)\<`TRoles` & [`IRandomNumberGenerator`](../../index/interfaces/IRandomNumberGenerator.md)\>

Declares `generate()`: the number must lie in the call's range.

#### Parameters

##### value

`number`

#### Returns

[`IConfiguredFixedRandomProviderBuilder`](IConfiguredFixedRandomProviderBuilder.md)\<`TRoles` & [`IRandomNumberGenerator`](../../index/interfaces/IRandomNumberGenerator.md)\>

***

### withHappensBeing()

> **withHappensBeing**(`outcome`): [`IConfiguredFixedRandomProviderBuilder`](IConfiguredFixedRandomProviderBuilder.md)\<`TRoles` & [`IRandomEventDecider`](../../index/interfaces/IRandomEventDecider.md)\>

Declares `happens()`: `true` needs chances above 0, `false` chances below certainty.

#### Parameters

##### outcome

`boolean`

#### Returns

[`IConfiguredFixedRandomProviderBuilder`](IConfiguredFixedRandomProviderBuilder.md)\<`TRoles` & [`IRandomEventDecider`](../../index/interfaces/IRandomEventDecider.md)\>

***

### withManyGeneratedValues()

> **withManyGeneratedValues**(`values`): [`IConfiguredFixedRandomProviderBuilder`](IConfiguredFixedRandomProviderBuilder.md)\<`TRoles` & [`IRandomManyNumberGenerator`](../../index/interfaces/IRandomManyNumberGenerator.md)\>

Declares `generateMany()`: the list must hold `count` numbers, each in the call's range,
all different when `distinct` is `true`.

#### Parameters

##### values

readonly `number`[]

#### Returns

[`IConfiguredFixedRandomProviderBuilder`](IConfiguredFixedRandomProviderBuilder.md)\<`TRoles` & [`IRandomManyNumberGenerator`](../../index/interfaces/IRandomManyNumberGenerator.md)\>

***

### withManyPickedIndexes()

> **withManyPickedIndexes**(`indexes`): [`IConfiguredFixedRandomProviderBuilder`](IConfiguredFixedRandomProviderBuilder.md)\<`TRoles` & [`IRandomManyPicker`](../../index/interfaces/IRandomManyPicker.md)\>

Declares `pickMany()` with indexes into `from`: `count` of them, each with chances above 0
if weighted, all different when `distinct` is `true`.

#### Parameters

##### indexes

readonly `number`[]

#### Returns

[`IConfiguredFixedRandomProviderBuilder`](IConfiguredFixedRandomProviderBuilder.md)\<`TRoles` & [`IRandomManyPicker`](../../index/interfaces/IRandomManyPicker.md)\>

***

### withPickedIndex()

> **withPickedIndex**(`index`): [`IConfiguredFixedRandomProviderBuilder`](IConfiguredFixedRandomProviderBuilder.md)\<`TRoles` & [`IRandomPicker`](../../index/interfaces/IRandomPicker.md)\>

Declares `pick()`: the index must exist in `from`, with chances above 0 if weighted.

#### Parameters

##### index

`number`

#### Returns

[`IConfiguredFixedRandomProviderBuilder`](IConfiguredFixedRandomProviderBuilder.md)\<`TRoles` & [`IRandomPicker`](../../index/interfaces/IRandomPicker.md)\>

***

### withShuffleOrder()

> **withShuffleOrder**(`order`): [`IConfiguredFixedRandomProviderBuilder`](IConfiguredFixedRandomProviderBuilder.md)\<`TRoles` & [`IRandomShuffler`](../../index/interfaces/IRandomShuffler.md)\>

Declares `shuffle()` and `toShuffled()` with the source index of each item, e.g. `[2, 0, 1]`.
The order must have as many indexes as `from` has items.

#### Parameters

##### order

readonly `number`[]

#### Returns

[`IConfiguredFixedRandomProviderBuilder`](IConfiguredFixedRandomProviderBuilder.md)\<`TRoles` & [`IRandomShuffler`](../../index/interfaces/IRandomShuffler.md)\>
