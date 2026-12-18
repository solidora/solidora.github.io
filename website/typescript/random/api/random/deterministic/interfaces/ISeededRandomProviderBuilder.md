[@solidora/random](../../index.md) / [deterministic](../index.md) / ISeededRandomProviderBuilder

# Interface: ISeededRandomProviderBuilder

Builds a seeded random provider.

## Methods

### create()

> **create**(): [`ISeededRandomProvider`](ISeededRandomProvider.md)

Builds the random provider.

#### Returns

[`ISeededRandomProvider`](ISeededRandomProvider.md)

***

### withAlgorithm()

> **withAlgorithm**(`algorithm`): `ISeededRandomProviderBuilder`

Sets the algorithm, `sfc32` by default.

#### Parameters

##### algorithm

[`IPseudoRandomAlgorithm`](IPseudoRandomAlgorithm.md)

#### Returns

`ISeededRandomProviderBuilder`

***

### withSeed()

> **withSeed**(`seed`): `ISeededRandomProviderBuilder`

Sets the seed, `0` by default.

#### Parameters

##### seed

`string` \| `number`

#### Returns

`ISeededRandomProviderBuilder`

#### Throws

If a number seed is not a safe integer.
