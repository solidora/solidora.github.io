[@solidora/cryptography](../../index.md) / [index](../index.md) / IHashing

# Interface: IHashing

The hashing group of a provider.

## Extends

- [`IHasher`](IHasher.md)

## Properties

### algorithm

> `readonly` **algorithm**: [`IHashAlgorithm`](IHashAlgorithm.md)

The hash algorithm in use.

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

#### Inherited from

[`IHasher`](IHasher.md).[`hash`](IHasher.md#hash)
