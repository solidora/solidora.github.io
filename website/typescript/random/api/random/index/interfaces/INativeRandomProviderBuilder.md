[@solidora/random](../../index.md) / [index](../index.md) / INativeRandomProviderBuilder

# Interface: INativeRandomProviderBuilder

Builds a native random provider that may conform to a contract.

## Extends

- [`ISourcedRandomProviderBuilder`](ISourcedRandomProviderBuilder.md)

## Methods

### conformTo()

> **conformTo**(`contract`): [`IConformedRandomProviderBuilder`](IConformedRandomProviderBuilder.md)\<[`ISecureRandomProvider`](ISecureRandomProvider.md)\>

Conforms the provider to `contract`. `"secure"` draws from `cryptoRandomSource`:
`crypto.getRandomValues` only, with no fallback, so `create()` throws where the runtime
lacks it.

#### Parameters

##### contract

`"secure"`

#### Returns

[`IConformedRandomProviderBuilder`](IConformedRandomProviderBuilder.md)\<[`ISecureRandomProvider`](ISecureRandomProvider.md)\>

#### Throws

If `contract` is not `"secure"`.

***

### create()

> **create**(): [`IRandomProvider`](IRandomProvider.md)

Builds the random provider.

#### Returns

[`IRandomProvider`](IRandomProvider.md)

#### Inherited from

[`ISourcedRandomProviderBuilder`](ISourcedRandomProviderBuilder.md).[`create`](ISourcedRandomProviderBuilder.md#create)
