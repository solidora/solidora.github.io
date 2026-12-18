[@solidora/cryptography](../../index.md) / [index](../index.md) / ISigner

# Interface: ISigner

Signs.

## Extended by

- [`ISigning`](ISigning.md)

## Methods

### sign()

> **sign**(`options`): `Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Signs `data` with the private key.

#### Parameters

##### options

###### data

[`BytesLike`](../type-aliases/BytesLike.md)

###### privateKey

[`SigningPrivateKey`](../type-aliases/SigningPrivateKey.md)

#### Returns

`Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>
