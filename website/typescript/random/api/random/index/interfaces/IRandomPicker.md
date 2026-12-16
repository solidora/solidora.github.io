[@solidora/random](../../index.md) / [index](../index.md) / IRandomPicker

# Interface: IRandomPicker

Picks values.

## Extended by

- [`IRandomProvider`](IRandomProvider.md)

## Methods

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
