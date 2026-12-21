[@solidora/core](../../index.md) / [index](../index.md) / IRandomByteGenerator

# Interface: IRandomByteGenerator

Draws random bytes. Deterministic sources fit too: a seeded stream, or the `secureRandomness`
of a deterministic `@solidora/cryptography` provider. Type a parameter with it where any byte
source may come in, such as the source that drives a deterministic provider.

## Extended by

- [`ISecureRandomByteGenerator`](ISecureRandomByteGenerator.md)

## Methods

### generateBytes()

> **generateBytes**(`options`): `Uint8Array`

Returns `length` bytes.

#### Parameters

##### options

###### length

`number`

#### Returns

`Uint8Array`
