[@solidora/random](../../index.md) / [index](../index.md) / IRandomEventDecider

# Interface: IRandomEventDecider

Decides whether events happen.

## Extended by

- [`IRandomProvider`](IRandomProvider.md)

## Methods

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
