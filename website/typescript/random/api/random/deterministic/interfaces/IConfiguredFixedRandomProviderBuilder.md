[@solidora/random](../../index.md) / [deterministic](../index.md) / IConfiguredFixedRandomProviderBuilder

# Interface: IConfiguredFixedRandomProviderBuilder\<TRoles\>

A fixed builder with at least one role, ready to build.

## Extends

- [`IFixedRandomProviderBuilder`](IFixedRandomProviderBuilder.md)\<`TRoles`\>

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

If a declared value is invalid.

***

### withGeneratedValue()

> **withGeneratedValue**(`value`): `IConfiguredFixedRandomProviderBuilder`\<`TRoles` & [`IRandomNumberGenerator`](../../index/interfaces/IRandomNumberGenerator.md)\>

Declares `generate()`: the number must lie in the call's range.

#### Parameters

##### value

`number`

#### Returns

`IConfiguredFixedRandomProviderBuilder`\<`TRoles` & [`IRandomNumberGenerator`](../../index/interfaces/IRandomNumberGenerator.md)\>

#### Inherited from

[`IFixedRandomProviderBuilder`](IFixedRandomProviderBuilder.md).[`withGeneratedValue`](IFixedRandomProviderBuilder.md#withgeneratedvalue)

***

### withHappensBeing()

> **withHappensBeing**(`outcome`): `IConfiguredFixedRandomProviderBuilder`\<`TRoles` & [`IRandomEventDecider`](../../index/interfaces/IRandomEventDecider.md)\>

Declares `happens()`: `true` needs chances above 0, `false` chances below certainty.

#### Parameters

##### outcome

`boolean`

#### Returns

`IConfiguredFixedRandomProviderBuilder`\<`TRoles` & [`IRandomEventDecider`](../../index/interfaces/IRandomEventDecider.md)\>

#### Inherited from

[`IFixedRandomProviderBuilder`](IFixedRandomProviderBuilder.md).[`withHappensBeing`](IFixedRandomProviderBuilder.md#withhappensbeing)

***

### withManyGeneratedValues()

> **withManyGeneratedValues**(`values`): `IConfiguredFixedRandomProviderBuilder`\<`TRoles` & [`IRandomManyNumberGenerator`](../../index/interfaces/IRandomManyNumberGenerator.md)\>

Declares `generateMany()`: the list must hold `count` numbers, each in the call's range,
all different when `distinct` is `true`.

#### Parameters

##### values

readonly `number`[]

#### Returns

`IConfiguredFixedRandomProviderBuilder`\<`TRoles` & [`IRandomManyNumberGenerator`](../../index/interfaces/IRandomManyNumberGenerator.md)\>

#### Inherited from

[`IFixedRandomProviderBuilder`](IFixedRandomProviderBuilder.md).[`withManyGeneratedValues`](IFixedRandomProviderBuilder.md#withmanygeneratedvalues)

***

### withManyPickedIndexes()

> **withManyPickedIndexes**(`indexes`): `IConfiguredFixedRandomProviderBuilder`\<`TRoles` & [`IRandomManyPicker`](../../index/interfaces/IRandomManyPicker.md)\>

Declares `pickMany()` with indexes into `from`: `count` of them, each with chances above 0
if weighted, all different when `distinct` is `true`.

#### Parameters

##### indexes

readonly `number`[]

#### Returns

`IConfiguredFixedRandomProviderBuilder`\<`TRoles` & [`IRandomManyPicker`](../../index/interfaces/IRandomManyPicker.md)\>

#### Inherited from

[`IFixedRandomProviderBuilder`](IFixedRandomProviderBuilder.md).[`withManyPickedIndexes`](IFixedRandomProviderBuilder.md#withmanypickedindexes)

***

### withPickedIndex()

> **withPickedIndex**(`index`): `IConfiguredFixedRandomProviderBuilder`\<`TRoles` & [`IRandomPicker`](../../index/interfaces/IRandomPicker.md)\>

Declares `pick()`: the index must exist in `from`, with chances above 0 if weighted.

#### Parameters

##### index

`number`

#### Returns

`IConfiguredFixedRandomProviderBuilder`\<`TRoles` & [`IRandomPicker`](../../index/interfaces/IRandomPicker.md)\>

#### Inherited from

[`IFixedRandomProviderBuilder`](IFixedRandomProviderBuilder.md).[`withPickedIndex`](IFixedRandomProviderBuilder.md#withpickedindex)

***

### withShuffleOrder()

> **withShuffleOrder**(`order`): `IConfiguredFixedRandomProviderBuilder`\<`TRoles` & [`IRandomShuffler`](../../index/interfaces/IRandomShuffler.md)\>

Declares `shuffle()` and `toShuffled()` with the source index of each item, e.g. `[2, 0, 1]`.
The order must have as many indexes as `from` has items.

#### Parameters

##### order

readonly `number`[]

#### Returns

`IConfiguredFixedRandomProviderBuilder`\<`TRoles` & [`IRandomShuffler`](../../index/interfaces/IRandomShuffler.md)\>

#### Inherited from

[`IFixedRandomProviderBuilder`](IFixedRandomProviderBuilder.md).[`withShuffleOrder`](IFixedRandomProviderBuilder.md#withshuffleorder)
