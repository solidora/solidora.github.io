[@solidora/cryptography](../../index.md) / [deterministic](../index.md) / ISourceDrivenCryptographyOptions

# Interface: ISourceDrivenCryptographyOptions

`asDrivenBy()` once `withSource()` was called: complete.

## Properties

### \[driveState\]?

> `readonly` `optional` **\[driveState\]?**: `"source"`

Type-only mark: never set at runtime.

## Methods

### withSource()

> **withSource**(`source`): `ISourceDrivenCryptographyOptions`

Where every random bytes, nonce and key value comes from (required), e.g. a seeded source or
the `secureRandomness` of another deterministic provider. Give a deterministic source: a
native one makes the values non-deterministic. Setting it again replaces it.

#### Parameters

##### source

`IRandomByteGenerator$1`

#### Returns

`ISourceDrivenCryptographyOptions`
