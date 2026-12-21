[@solidora/random](../../index.md) / [index](../index.md) / IRandomProvider

# Interface: IRandomProvider

Draws numbers, picks values, shuffles arrays and decides events, one or several at once.

## Extends

- [`IRandomNumberGenerator`](IRandomNumberGenerator.md)
- [`IRandomManyNumberGenerator`](IRandomManyNumberGenerator.md)
- [`IRandomPicker`](IRandomPicker.md)
- [`IRandomManyPicker`](IRandomManyPicker.md)
- [`IRandomShuffler`](IRandomShuffler.md)
- [`IRandomEventDecider`](IRandomEventDecider.md)

## Extended by

- [`ISecureRandomProvider`](ISecureRandomProvider.md)
- [`ISeededRandomProvider`](../../deterministic/interfaces/ISeededRandomProvider.md)

## Methods

### generate()

> **generate**(`range`): `number`

Draws a number uniformly from a range.

#### Parameters

##### range

[`RandomRange`](../type-aliases/RandomRange.md)

#### Returns

`number`

#### Throws

If the range holds no such number, a bound is not finite, or a
whole range goes beyond safe integers.

#### Inherited from

[`IRandomNumberGenerator`](IRandomNumberGenerator.md).[`generate`](IRandomNumberGenerator.md#generate)

***

### generateMany()

> **generateMany**(`range`): `number`[]

Draws `count` numbers uniformly from a range, all different when `distinct` is `true`.
Each number costs one draw, so `generateMany` without `distinct` returns what `count` calls
to `generate` would.

#### Parameters

##### range

[`RandomManyRange`](../type-aliases/RandomManyRange.md)

#### Returns

`number`[]

#### Throws

If `count` is missing or `distinct` is not a boolean.

#### Throws

If `count` is not a safe integer of at least 0, the range is invalid as
in `generate`, or `distinct` asks for more numbers than the range holds.

#### Inherited from

[`IRandomManyNumberGenerator`](IRandomManyNumberGenerator.md).[`generateMany`](IRandomManyNumberGenerator.md#generatemany)

***

### happens()

> **happens**(`likelihood`): `boolean`

Tells whether an event happens, given `chances` out of `outOf`, or a `probability` from 0 to 1.

#### Parameters

##### likelihood

[`Likelihood`](../type-aliases/Likelihood.md)

#### Returns

`boolean`

#### Throws

If the likelihood is out of bounds, or `chances`/`outOf` are not integers.

#### Inherited from

[`IRandomEventDecider`](IRandomEventDecider.md).[`happens`](IRandomEventDecider.md#happens)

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

readonly [`IWeightedChoice`](IWeightedChoice.md)\<`T`\>[]

##### Returns

`T`

##### Throws

If a chance is not a non-negative integer, or they add up to 0.

##### Inherited from

[`IRandomPicker`](IRandomPicker.md).[`pick`](IRandomPicker.md#pick)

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

[`IRandomPicker`](IRandomPicker.md).[`pick`](IRandomPicker.md#pick)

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

readonly [`IWeightedChoice`](IWeightedChoice.md)\<`T`\>[]

##### Returns

`T`[]

##### Throws

If `count` is missing or `distinct` is not a boolean.

##### Throws

If `count` is not a safe integer of at least 0, a chance is invalid as
in `pick`, or `distinct` asks for more values than `from` has with chances above 0.

##### Inherited from

[`IRandomManyPicker`](IRandomManyPicker.md).[`pickMany`](IRandomManyPicker.md#pickmany)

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

[`IRandomManyPicker`](IRandomManyPicker.md).[`pickMany`](IRandomManyPicker.md#pickmany)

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

[`IRandomShuffler`](IRandomShuffler.md).[`shuffle`](IRandomShuffler.md#shuffle)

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

[`IRandomShuffler`](IRandomShuffler.md).[`toShuffled`](IRandomShuffler.md#toshuffled)
