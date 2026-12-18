[@solidora/random](../../index.md) / [index](../index.md) / IRandomManyNumberGenerator

# Interface: IRandomManyNumberGenerator

Draws several numbers at once.

## Extended by

- [`IRandomProvider`](IRandomProvider.md)

## Methods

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
