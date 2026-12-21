[@solidora/random](../../index.md) / [deterministic](../index.md) / IDrivenRandomProviderBuilder

# Interface: IDrivenRandomProviderBuilder\<TProvider\>

Builds a random provider whose values derive from a seed or a byte source.

## Type Parameters

### TProvider

`TProvider` *extends* [`IRandomProvider`](../../index/interfaces/IRandomProvider.md)

## Methods

### conformTo()

> **conformTo**(`contract`): [`IConformedRandomProviderBuilder`](../../index/interfaces/IConformedRandomProviderBuilder.md)\<`TProvider` & [`ISecureRandom`](../../index/interfaces/ISecureRandom.md)\>

Types the provider as `"secure"`, a test double for code asking for an
`ISecureRandomProvider`. Its values stay deterministic.

#### Parameters

##### contract

`"secure"`

#### Returns

[`IConformedRandomProviderBuilder`](../../index/interfaces/IConformedRandomProviderBuilder.md)\<`TProvider` & [`ISecureRandom`](../../index/interfaces/ISecureRandom.md)\>

#### Throws

If `contract` is not `"secure"`.

***

### create()

> **create**(): `TProvider`

Builds the random provider.

#### Returns

`TProvider`

#### Throws

If the algorithm doesn't start a generator.
