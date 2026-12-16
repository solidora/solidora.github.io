[@solidora/random](../../index.md) / [deterministic](../index.md) / IConfiguredSequentialRandomProviderBuilder

# Interface: IConfiguredSequentialRandomProviderBuilder\<TRoles\>

A sequential builder with at least one role, ready to build.

## Extends

- [`ISequentialRandomProviderBuilder`](ISequentialRandomProviderBuilder.md)\<`TRoles`\>

## Type Parameters

### TRoles

`TRoles`

## Methods

### create()

> **create**(): `TRoles`

Builds a provider with exactly the declared roles.

#### Returns

`TRoles`

#### Throws

If a declared value is invalid, or a list is empty.

***

### withGeneratedValues()

> **withGeneratedValues**(`values`): `IConfiguredSequentialRandomProviderBuilder`\<`TRoles` & [`IRandomNumberGenerator`](../../index/interfaces/IRandomNumberGenerator.md)\>

Declares `generate()`: each number must lie in the range of the call that returns it.

#### Parameters

##### values

readonly `number`[]

#### Returns

`IConfiguredSequentialRandomProviderBuilder`\<`TRoles` & [`IRandomNumberGenerator`](../../index/interfaces/IRandomNumberGenerator.md)\>

#### Inherited from

[`ISequentialRandomProviderBuilder`](ISequentialRandomProviderBuilder.md).[`withGeneratedValues`](ISequentialRandomProviderBuilder.md#withgeneratedvalues)

***

### withHappensBeing()

> **withHappensBeing**(`outcomes`): `IConfiguredSequentialRandomProviderBuilder`\<`TRoles` & [`IRandomEventDecider`](../../index/interfaces/IRandomEventDecider.md)\>

Declares `happens()`: `true` needs chances above 0, `false` chances below certainty.

#### Parameters

##### outcomes

readonly `boolean`[]

#### Returns

`IConfiguredSequentialRandomProviderBuilder`\<`TRoles` & [`IRandomEventDecider`](../../index/interfaces/IRandomEventDecider.md)\>

#### Inherited from

[`ISequentialRandomProviderBuilder`](ISequentialRandomProviderBuilder.md).[`withHappensBeing`](ISequentialRandomProviderBuilder.md#withhappensbeing)

***

### withManyGeneratedValueLists()

> **withManyGeneratedValueLists**(`lists`): `IConfiguredSequentialRandomProviderBuilder`\<`TRoles` & [`IRandomManyNumberGenerator`](../../index/interfaces/IRandomManyNumberGenerator.md)\>

Declares `generateMany()`, one list per call: each list must hold `count` numbers in the
range of its call, all different when `distinct` is `true`.

#### Parameters

##### lists

readonly (readonly `number`[])[]

#### Returns

`IConfiguredSequentialRandomProviderBuilder`\<`TRoles` & [`IRandomManyNumberGenerator`](../../index/interfaces/IRandomManyNumberGenerator.md)\>

#### Inherited from

[`ISequentialRandomProviderBuilder`](ISequentialRandomProviderBuilder.md).[`withManyGeneratedValueLists`](ISequentialRandomProviderBuilder.md#withmanygeneratedvaluelists)

***

### withManyPickedIndexLists()

> **withManyPickedIndexLists**(`lists`): `IConfiguredSequentialRandomProviderBuilder`\<`TRoles` & [`IRandomManyPicker`](../../index/interfaces/IRandomManyPicker.md)\>

Declares `pickMany()`, one list of indexes into `from` per call: `count` of them, each with
chances above 0 if weighted, all different when `distinct` is `true`.

#### Parameters

##### lists

readonly (readonly `number`[])[]

#### Returns

`IConfiguredSequentialRandomProviderBuilder`\<`TRoles` & [`IRandomManyPicker`](../../index/interfaces/IRandomManyPicker.md)\>

#### Inherited from

[`ISequentialRandomProviderBuilder`](ISequentialRandomProviderBuilder.md).[`withManyPickedIndexLists`](ISequentialRandomProviderBuilder.md#withmanypickedindexlists)

***

### withPickedIndexes()

> **withPickedIndexes**(`indexes`): `IConfiguredSequentialRandomProviderBuilder`\<`TRoles` & [`IRandomPicker`](../../index/interfaces/IRandomPicker.md)\>

Declares `pick()`: each index must exist in `from`, with chances above 0 if weighted.

#### Parameters

##### indexes

readonly `number`[]

#### Returns

`IConfiguredSequentialRandomProviderBuilder`\<`TRoles` & [`IRandomPicker`](../../index/interfaces/IRandomPicker.md)\>

#### Inherited from

[`ISequentialRandomProviderBuilder`](ISequentialRandomProviderBuilder.md).[`withPickedIndexes`](ISequentialRandomProviderBuilder.md#withpickedindexes)

***

### withShuffleOrders()

> **withShuffleOrders**(`orders`): `IConfiguredSequentialRandomProviderBuilder`\<`TRoles` & [`IRandomShuffler`](../../index/interfaces/IRandomShuffler.md)\>

Declares `shuffle()` and `toShuffled()`, which take turns on the same orders. Each order
lists the source index of each item, e.g. `[2, 0, 1]`, and must match the length of `from`.

#### Parameters

##### orders

readonly (readonly `number`[])[]

#### Returns

`IConfiguredSequentialRandomProviderBuilder`\<`TRoles` & [`IRandomShuffler`](../../index/interfaces/IRandomShuffler.md)\>

#### Inherited from

[`ISequentialRandomProviderBuilder`](ISequentialRandomProviderBuilder.md).[`withShuffleOrders`](ISequentialRandomProviderBuilder.md#withshuffleorders)
