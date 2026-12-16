[@solidora/random](../../index.md) / [index](../index.md) / IRandomManyPicker

# Interface: IRandomManyPicker

Picks several values at once.

## Extended by

- [`IRandomProvider`](IRandomProvider.md)

## Methods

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
