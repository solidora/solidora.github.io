[@solidora/cryptography](../../index.md) / [index](../index.md) / IEncryption

# Interface: IEncryption

The encryption group of a provider (AES-256-GCM by default).

## Extends

- [`IEncryptionKeyGenerator`](IEncryptionKeyGenerator.md)
- [`IEncryptionKeyImporter`](IEncryptionKeyImporter.md)
- [`IEncryptionKeyExporter`](IEncryptionKeyExporter.md)
- [`IEncrypter`](IEncrypter.md)
- [`IDecrypter`](IDecrypter.md)

## Properties

### algorithm

> `readonly` **algorithm**: [`IEncryptionAlgorithm`](IEncryptionAlgorithm.md)

The encryption algorithm in use.

## Methods

### decrypt()

> **decrypt**(`options`): `Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Decrypts what `encrypt` returned. `additionalData`: the same associated data as encrypt.

#### Parameters

##### options

###### additionalData?

[`BytesLike`](../type-aliases/BytesLike.md)

###### encrypted

[`IEncrypted`](IEncrypted.md)

###### key

[`EncryptionKey`](../type-aliases/EncryptionKey.md)

#### Returns

`Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

#### Throws

If the data, nonce, key or associated data don't match
(tampering or a wrong key).

#### Inherited from

[`IDecrypter`](IDecrypter.md).[`decrypt`](IDecrypter.md#decrypt)

***

### encrypt()

> **encrypt**(`options`): `Promise`\<[`IEncrypted`](IEncrypted.md)\>

Encrypts `data` under a fresh nonce: a nonce must never repeat with the same key.
`additionalData` is the AEAD "associated data": authenticated but not encrypted (a header,
a record id); decrypting needs the same value.

#### Parameters

##### options

###### additionalData?

[`BytesLike`](../type-aliases/BytesLike.md)

###### data

[`BytesLike`](../type-aliases/BytesLike.md)

###### key

[`EncryptionKey`](../type-aliases/EncryptionKey.md)

#### Returns

`Promise`\<[`IEncrypted`](IEncrypted.md)\>

#### Inherited from

[`IEncrypter`](IEncrypter.md).[`encrypt`](IEncrypter.md#encrypt)

***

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

##### Inherited from

[`IEncryptionKeyExporter`](IEncryptionKeyExporter.md).[`exportKey`](IEncryptionKeyExporter.md#exportkey)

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

##### Inherited from

[`IEncryptionKeyExporter`](IEncryptionKeyExporter.md).[`exportKey`](IEncryptionKeyExporter.md#exportkey)

***

### generateKey()

#### Call Signature

> **generateKey**(`options`): `Promise`\<[`Exportable`](../type-aliases/Exportable.md)\<[`EncryptionKey`](../type-aliases/EncryptionKey.md)\>\>

Generates an exportable encryption key.

##### Parameters

###### options

###### exportable

`true`

##### Returns

`Promise`\<[`Exportable`](../type-aliases/Exportable.md)\<[`EncryptionKey`](../type-aliases/EncryptionKey.md)\>\>

##### Inherited from

[`IEncryptionKeyGenerator`](IEncryptionKeyGenerator.md).[`generateKey`](IEncryptionKeyGenerator.md#generatekey)

#### Call Signature

> **generateKey**(`options?`): `Promise`\<[`EncryptionKey`](../type-aliases/EncryptionKey.md)\>

Generates an encryption key, not exportable unless asked for.

##### Parameters

###### options?

[`IExportableOption`](IExportableOption.md)

##### Returns

`Promise`\<[`EncryptionKey`](../type-aliases/EncryptionKey.md)\>

##### Inherited from

[`IEncryptionKeyGenerator`](IEncryptionKeyGenerator.md).[`generateKey`](IEncryptionKeyGenerator.md#generatekey)

***

### importKey()

#### Call Signature

> **importKey**(`options`): `Promise`\<[`Exportable`](../type-aliases/Exportable.md)\<[`EncryptionKey`](../type-aliases/EncryptionKey.md)\>\>

Imports an encryption key as exportable.

##### Parameters

###### options

[`SymmetricKeySource`](../type-aliases/SymmetricKeySource.md) & `object`

##### Returns

`Promise`\<[`Exportable`](../type-aliases/Exportable.md)\<[`EncryptionKey`](../type-aliases/EncryptionKey.md)\>\>

##### Inherited from

[`IEncryptionKeyImporter`](IEncryptionKeyImporter.md).[`importKey`](IEncryptionKeyImporter.md#importkey)

#### Call Signature

> **importKey**(`options`): `Promise`\<[`EncryptionKey`](../type-aliases/EncryptionKey.md)\>

Imports an encryption key, not exportable unless asked for.

##### Parameters

###### options

[`SymmetricKeySource`](../type-aliases/SymmetricKeySource.md) & [`IExportableOption`](IExportableOption.md)

##### Returns

`Promise`\<[`EncryptionKey`](../type-aliases/EncryptionKey.md)\>

##### Throws

If the data is malformed or a JWK names another algorithm.

##### Inherited from

[`IEncryptionKeyImporter`](IEncryptionKeyImporter.md).[`importKey`](IEncryptionKeyImporter.md#importkey)
