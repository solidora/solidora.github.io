[@solidora/cryptography](../../index.md) / [index](../index.md) / ISecureRandomByteGenerator

# Interface: ISecureRandomByteGenerator

Draws secure random bytes, from the platform's CSPRNG only (never `Math.random`).

## Extends

- [`IRandomByteGenerator`](../../deterministic/type-aliases/IRandomByteGenerator.md)

## Extended by

- [`ISecureRandomness`](ISecureRandomness.md)

## Methods

### generateBytes()

> **generateBytes**(`options`): `Uint8Array`

Draws `length` bytes, any length: drawn in 64 KiB chunks, WebCrypto's limit per call.

#### Parameters

##### options

###### length

`number`

#### Returns

`Uint8Array`

#### Throws

If `length` is not a safe integer of at least 0.
