[@solidora/cryptography](../../index.md) / [index](../index.md) / IEncryptionKeyExporter

# Interface: IEncryptionKeyExporter

Reads back exportable encryption keys.

## Extended by

- [`IEncryption`](IEncryption.md)

## Methods

### exportKey()

#### Call Signature

> **exportKey**(`options`): `Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Exports the raw key bytes.

##### Parameters

###### options

###### format

`"raw"`

###### key

[`Exportable`](../type-aliases/Exportable.md)\<[`EncryptionKey`](../type-aliases/EncryptionKey.md)\>

##### Returns

`Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

#### Call Signature

> **exportKey**(`options`): `Promise`\<[`IJsonWebKey`](IJsonWebKey.md)\>

Exports the key as a JWK.

##### Parameters

###### options

###### format

`"jwk"`

###### key

[`Exportable`](../type-aliases/Exportable.md)\<[`EncryptionKey`](../type-aliases/EncryptionKey.md)\>

##### Returns

`Promise`\<[`IJsonWebKey`](IJsonWebKey.md)\>
