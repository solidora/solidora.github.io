[@solidora/cryptography](../../index.md) / [deterministic](../index.md) / IDrivenCryptographyOptions

# Interface: IDrivenCryptographyOptions

`asDrivenBy()`'s options, before `withSource()` is called: a callback must call it.

## Properties

### \[driveState\]?

> `readonly` `optional` **\[driveState\]?**: `"none"`

Type-only mark: never set at runtime.

## Methods

### withSource()

> **withSource**(`source`): [`ISourceDrivenCryptographyOptions`](ISourceDrivenCryptographyOptions.md)

Where every random bytes, nonce and key value comes from (required), e.g. a seeded source or
the `secureRandomness` of another deterministic provider. Give a deterministic source: a
native one makes the values non-deterministic. Setting it again replaces it.

#### Parameters

##### source

`IRandomByteGenerator$1`

#### Returns

[`ISourceDrivenCryptographyOptions`](ISourceDrivenCryptographyOptions.md)

#### Throws

If `source` has no `generateBytes` method.
