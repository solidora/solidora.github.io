[@solidora/cryptography](../../index.md) / [index](../index.md) / ISecureRandomness

# Interface: ISecureRandomness

The secure randomness group of a provider.

## Extends

- [`ISecureRandomByteGenerator`](ISecureRandomByteGenerator.md)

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

#### Inherited from

[`ISecureRandomByteGenerator`](ISecureRandomByteGenerator.md).[`generateBytes`](ISecureRandomByteGenerator.md#generatebytes)
