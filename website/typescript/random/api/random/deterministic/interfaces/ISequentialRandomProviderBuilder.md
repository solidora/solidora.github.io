[@solidora/random](../../index.md) / [deterministic](../index.md) / ISequentialRandomProviderBuilder

# Interface: ISequentialRandomProviderBuilder\<TRoles\>

Declares the roles of a sequential random provider: each role returns its values in order,
then repeats the last one. Each call checks the value against its arguments, and throws a
`RangeError` if the system provider could not return it.

## Extended by

- [`IConfiguredSequentialRandomProviderBuilder`](IConfiguredSequentialRandomProviderBuilder.md)

## Type Parameters

### TRoles

`TRoles` = `unknown`

## Methods

### withGeneratedValues()

> **withGeneratedValues**(`values`): [`IConfiguredSequentialRandomProviderBuilder`](IConfiguredSequentialRandomProviderBuilder.md)\<`TRoles` & [`IRandomNumberGenerator`](../../index/interfaces/IRandomNumberGenerator.md)\>

Declares `generate()`: each number must lie in the range of the call that returns it.

#### Parameters

##### values

readonly `number`[]

#### Returns

[`IConfiguredSequentialRandomProviderBuilder`](IConfiguredSequentialRandomProviderBuilder.md)\<`TRoles` & [`IRandomNumberGenerator`](../../index/interfaces/IRandomNumberGenerator.md)\>

***

### withHappensBeing()

> **withHappensBeing**(`outcomes`): [`IConfiguredSequentialRandomProviderBuilder`](IConfiguredSequentialRandomProviderBuilder.md)\<`TRoles` & [`IRandomEventDecider`](../../index/interfaces/IRandomEventDecider.md)\>

Declares `happens()`: `true` needs chances above 0, `false` chances below certainty.

#### Parameters

##### outcomes

readonly `boolean`[]

#### Returns

[`IConfiguredSequentialRandomProviderBuilder`](IConfiguredSequentialRandomProviderBuilder.md)\<`TRoles` & [`IRandomEventDecider`](../../index/interfaces/IRandomEventDecider.md)\>

***

### withManyGeneratedValueLists()

> **withManyGeneratedValueLists**(`lists`): [`IConfiguredSequentialRandomProviderBuilder`](IConfiguredSequentialRandomProviderBuilder.md)\<`TRoles` & [`IRandomManyNumberGenerator`](../../index/interfaces/IRandomManyNumberGenerator.md)\>

Declares `generateMany()`, one list per call: each list must hold `count` numbers in the
range of its call, all different when `distinct` is `true`.

#### Parameters

##### lists

readonly (readonly `number`[])[]

#### Returns

[`IConfiguredSequentialRandomProviderBuilder`](IConfiguredSequentialRandomProviderBuilder.md)\<`TRoles` & [`IRandomManyNumberGenerator`](../../index/interfaces/IRandomManyNumberGenerator.md)\>

***

### withManyPickedIndexLists()

> **withManyPickedIndexLists**(`lists`): [`IConfiguredSequentialRandomProviderBuilder`](IConfiguredSequentialRandomProviderBuilder.md)\<`TRoles` & [`IRandomManyPicker`](../../index/interfaces/IRandomManyPicker.md)\>

Declares `pickMany()`, one list of indexes into `from` per call: `count` of them, each with
chances above 0 if weighted, all different when `distinct` is `true`.

#### Parameters

##### lists

readonly (readonly `number`[])[]

#### Returns

[`IConfiguredSequentialRandomProviderBuilder`](IConfiguredSequentialRandomProviderBuilder.md)\<`TRoles` & [`IRandomManyPicker`](../../index/interfaces/IRandomManyPicker.md)\>

***

### withPickedIndexes()

> **withPickedIndexes**(`indexes`): [`IConfiguredSequentialRandomProviderBuilder`](IConfiguredSequentialRandomProviderBuilder.md)\<`TRoles` & [`IRandomPicker`](../../index/interfaces/IRandomPicker.md)\>

Declares `pick()`: each index must exist in `from`, with chances above 0 if weighted.

#### Parameters

##### indexes

readonly `number`[]

#### Returns

[`IConfiguredSequentialRandomProviderBuilder`](IConfiguredSequentialRandomProviderBuilder.md)\<`TRoles` & [`IRandomPicker`](../../index/interfaces/IRandomPicker.md)\>

***

### withShuffleOrders()

> **withShuffleOrders**(`orders`): [`IConfiguredSequentialRandomProviderBuilder`](IConfiguredSequentialRandomProviderBuilder.md)\<`TRoles` & [`IRandomShuffler`](../../index/interfaces/IRandomShuffler.md)\>

Declares `shuffle()` and `toShuffled()`, which take turns on the same orders. Each order
lists the source index of each item, e.g. `[2, 0, 1]`, and must match the length of `from`.

#### Parameters

##### orders

readonly (readonly `number`[])[]

#### Returns

[`IConfiguredSequentialRandomProviderBuilder`](IConfiguredSequentialRandomProviderBuilder.md)\<`TRoles` & [`IRandomShuffler`](../../index/interfaces/IRandomShuffler.md)\>
