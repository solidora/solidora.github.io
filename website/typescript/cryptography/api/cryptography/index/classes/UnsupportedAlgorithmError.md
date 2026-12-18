[@solidora/cryptography](../../index.md) / [index](../index.md) / UnsupportedAlgorithmError

# Class: UnsupportedAlgorithmError

An algorithm, and every fallback configured for it, is not supported by this runtime.

## Extends

- `Error`

## Constructors

### Constructor

> **new UnsupportedAlgorithmError**(`algorithm`, `fallbacks?`): `UnsupportedAlgorithmError`

Names the configured algorithm and the fallbacks that were tried.

#### Parameters

##### algorithm

[`IHashAlgorithm`](../interfaces/IHashAlgorithm.md) \| [`IEncryptionAlgorithm`](../interfaces/IEncryptionAlgorithm.md) \| [`ISigningAlgorithm`](../interfaces/ISigningAlgorithm.md)

##### fallbacks?

readonly `object`[]

#### Returns

`UnsupportedAlgorithmError`

#### Overrides

`Error.constructor`

## Properties

### algorithm

> `readonly` **algorithm**: [`IHashAlgorithm`](../interfaces/IHashAlgorithm.md) \| [`IEncryptionAlgorithm`](../interfaces/IEncryptionAlgorithm.md) \| [`ISigningAlgorithm`](../interfaces/ISigningAlgorithm.md)

The configured algorithm.

***

### cause?

> `optional` **cause?**: `unknown`

#### Inherited from

`Error.cause`

***

### message

> **message**: `string`

#### Inherited from

`Error.message`

***

### name

> **name**: `string`

#### Inherited from

`Error.name`

***

### stack?

> `optional` **stack?**: `string`

#### Inherited from

`Error.stack`

## Methods

### isError()

> `static` **isError**(`error`): `error is Error`

Indicates whether the argument provided is a built-in Error instance or not.

#### Parameters

##### error

`unknown`

#### Returns

`error is Error`

#### Inherited from

`Error.isError`
