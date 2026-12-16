[@solidora/random](../../index.md) / [deterministic](../index.md) / ISeeded

# Interface: ISeeded

What a seeded provider was built with.

## Extended by

- [`ISeededRandomProvider`](ISeededRandomProvider.md)

## Accessors

### algorithm

#### Get Signature

> **get** **algorithm**(): [`IPseudoRandomAlgorithm`](IPseudoRandomAlgorithm.md)

The algorithm given to `withAlgorithm()`, `sfc32` by default.

##### Returns

[`IPseudoRandomAlgorithm`](IPseudoRandomAlgorithm.md)

***

### seed

#### Get Signature

> **get** **seed**(): `string` \| `number`

The seed given to `withSeed()`, `0` by default.

##### Returns

`string` \| `number`
