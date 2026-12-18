[@solidora/cryptography](../../index.md) / [index](../index.md) / ISecureByteGenerator

# Interface: ISecureByteGenerator

Draws secure random bytes, from the platform's CSPRNG only (never `Math.random`).

## Methods

### generate()

> **generate**(`options`): `Uint8Array`

Draws `length` bytes, any length: drawn in 64 KiB chunks, WebCrypto's limit per call.

#### Parameters

##### options

###### length

`number`

#### Returns

`Uint8Array`

#### Throws

If `length` is not a safe integer of at least 0.
