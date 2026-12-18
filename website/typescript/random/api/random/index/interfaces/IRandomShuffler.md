[@solidora/random](../../index.md) / [index](../index.md) / IRandomShuffler

# Interface: IRandomShuffler

Shuffles arrays.

## Extended by

- [`IRandomProvider`](IRandomProvider.md)

## Methods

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
