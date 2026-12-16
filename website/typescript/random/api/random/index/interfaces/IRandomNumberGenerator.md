[@solidora/random](../../index.md) / [index](../index.md) / IRandomNumberGenerator

# Interface: IRandomNumberGenerator

Draws numbers.

## Extended by

- [`IRandomProvider`](IRandomProvider.md)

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
