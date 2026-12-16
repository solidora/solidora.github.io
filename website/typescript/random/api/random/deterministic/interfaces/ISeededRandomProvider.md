[@solidora/random](../../index.md) / [deterministic](../index.md) / ISeededRandomProvider

# Interface: ISeededRandomProvider

A provider drawing from a seeded algorithm: the same seed gives the same values.

## Extends

- [`IRandomProvider`](../../index/interfaces/IRandomProvider.md)
- [`ISeeded`](ISeeded.md)

## Accessors

### algorithm

#### Get Signature

> **get** **algorithm**(): [`IPseudoRandomAlgorithm`](IPseudoRandomAlgorithm.md)

The algorithm given to `withAlgorithm()`, `sfc32` by default.

##### Returns

[`IPseudoRandomAlgorithm`](IPseudoRandomAlgorithm.md)

#### Inherited from

[`ISeeded`](ISeeded.md).[`algorithm`](ISeeded.md#algorithm)

***

### seed

#### Get Signature

> **get** **seed**(): `string` \| `number`

The seed given to `withSeed()`, `0` by default.

##### Returns

`string` \| `number`

#### Inherited from

[`ISeeded`](ISeeded.md).[`seed`](ISeeded.md#seed)

## Methods

### generate()

> **generate**(`range`): `number`

Draws a number uniformly from a range.

#### Parameters

##### range

[`RandomRange`](../../index/type-aliases/RandomRange.md)

#### Returns

`number`

#### Throws

If the range holds no such number, a bound is not finite, or a
whole range goes beyond safe integers.

#### Inherited from

[`IRandomProvider`](../../index/interfaces/IRandomProvider.md).[`generate`](../../index/interfaces/IRandomProvider.md#generate)

***

### generateMany()

> **generateMany**(`range`): `number`[]

Draws `count` numbers uniformly from a range, all different when `distinct` is `true`.
Each number costs one draw, so `generateMany` without `distinct` returns what `count` calls
to `generate` would.

#### Parameters

##### range

[`RandomManyRange`](../../index/type-aliases/RandomManyRange.md)

#### Returns

`number`[]

#### Throws

If `count` is missing or `distinct` is not a boolean.

#### Throws

If `count` is not a safe integer of at least 0, the range is invalid as
in `generate`, or `distinct` asks for more numbers than the range holds.

#### Inherited from

[`IRandomProvider`](../../index/interfaces/IRandomProvider.md).[`generateMany`](../../index/interfaces/IRandomProvider.md#generatemany)

***

### happens()

> **happens**(`likelihood`): `boolean`

Tells whether an event happens, given `chances` out of `outOf`, or a `probability` from 0 to 1.

#### Parameters

##### likelihood

[`Likelihood`](../../index/type-aliases/Likelihood.md)

#### Returns

`boolean`

#### Throws

If the likelihood is out of bounds, or `chances`/`outOf` are not integers.

#### Inherited from

[`IRandomProvider`](../../index/interfaces/IRandomProvider.md).[`happens`](../../index/interfaces/IRandomProvider.md#happens)

***

### pick()

#### Call Signature

> **pick**\<`T`\>(`options`): `T`

Picks one value, each according to its relative chances.

##### Type Parameters

###### T

`T`

##### Parameters

###### options

###### from

readonly [`IWeightedChoice`](../../index/interfaces/IWeightedChoice.md)\<`T`\>[]

##### Returns

`T`

##### Throws

If a chance is not a non-negative integer, or they add up to 0.

##### Inherited from

[`IRandomProvider`](../../index/interfaces/IRandomProvider.md).[`pick`](../../index/interfaces/IRandomProvider.md#pick)

#### Call Signature

> **pick**\<`T`\>(`options`): `T`

Picks one value, each with the same chances.

##### Type Parameters

###### T

`T`

##### Parameters

###### options

###### from

readonly `T`[]

##### Returns

`T`

##### Throws

If `from` is empty.

##### Inherited from

[`IRandomProvider`](../../index/interfaces/IRandomProvider.md).[`pick`](../../index/interfaces/IRandomProvider.md#pick)

***

### pickMany()

#### Call Signature

> **pickMany**\<`T`\>(`options`): `T`[]

Picks `count` values, each according to its relative chances. With `distinct`, a position
of `from` is picked at most once.

##### Type Parameters

###### T

`T`

##### Parameters

###### options

###### count

`number`

###### distinct?

`boolean`

###### from

readonly [`IWeightedChoice`](../../index/interfaces/IWeightedChoice.md)\<`T`\>[]

##### Returns

`T`[]

##### Throws

If `count` is missing or `distinct` is not a boolean.

##### Throws

If `count` is not a safe integer of at least 0, a chance is invalid as
in `pick`, or `distinct` asks for more values than `from` has with chances above 0.

##### Inherited from

[`IRandomProvider`](../../index/interfaces/IRandomProvider.md).[`pickMany`](../../index/interfaces/IRandomProvider.md#pickmany)

#### Call Signature

> **pickMany**\<`T`\>(`options`): `T`[]

Picks `count` values, each with the same chances. With `distinct`, a position of `from` is
picked at most once.

##### Type Parameters

###### T

`T`

##### Parameters

###### options

###### count

`number`

###### distinct?

`boolean`

###### from

readonly `T`[]

##### Returns

`T`[]

##### Throws

If `count` is missing or `distinct` is not a boolean.

##### Throws

If `count` is not a safe integer of at least 0, `from` is empty while
`count` is above 0, or `distinct` asks for more values than `from` has.

##### Inherited from

[`IRandomProvider`](../../index/interfaces/IRandomProvider.md).[`pickMany`](../../index/interfaces/IRandomProvider.md#pickmany)

***

### shuffle()

> **shuffle**\<`T`\>(`options`): `void`

Shuffles `from` itself, like `Array.prototype.sort`.

#### Type Parameters

##### T

`T`

#### Parameters

##### options

###### from

`T`[]

#### Returns

`void`

#### Inherited from

[`IRandomProvider`](../../index/interfaces/IRandomProvider.md).[`shuffle`](../../index/interfaces/IRandomProvider.md#shuffle)

***

### toShuffled()

> **toShuffled**\<`T`\>(`options`): `T`[]

Returns a shuffled copy of `from`, like `Array.prototype.toSorted`.

#### Type Parameters

##### T

`T`

#### Parameters

##### options

###### from

readonly `T`[]

#### Returns

`T`[]

#### Inherited from

[`IRandomProvider`](../../index/interfaces/IRandomProvider.md).[`toShuffled`](../../index/interfaces/IRandomProvider.md#toshuffled)
