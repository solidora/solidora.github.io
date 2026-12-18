[@solidora/cryptography](../../index.md) / [index](../index.md) / IHasher

# Interface: IHasher

Hashes data with the provider's hash algorithm (SHA-256 by default).

## Extended by

- [`IHashing`](IHashing.md)

## Methods

### hash()

> **hash**(`options`): `Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Hashes `data`.

#### Parameters

##### options

###### data

[`BytesLike`](../type-aliases/BytesLike.md)

#### Returns

`Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

#### Throws

If `data` is neither a `Uint8Array` nor a well-formed string.
