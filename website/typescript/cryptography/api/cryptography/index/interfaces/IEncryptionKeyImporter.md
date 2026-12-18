[@solidora/cryptography](../../index.md) / [index](../index.md) / IEncryptionKeyImporter

# Interface: IEncryptionKeyImporter

Loads stored encryption keys.

## Extended by

- [`IEncryption`](IEncryption.md)

## Methods

### importKey()

#### Call Signature

> **importKey**(`options`): `Promise`\<[`Exportable`](../type-aliases/Exportable.md)\<[`EncryptionKey`](../type-aliases/EncryptionKey.md)\>\>

Imports an encryption key as exportable.

##### Parameters

###### options

[`SymmetricKeySource`](../type-aliases/SymmetricKeySource.md) & `object`

##### Returns

`Promise`\<[`Exportable`](../type-aliases/Exportable.md)\<[`EncryptionKey`](../type-aliases/EncryptionKey.md)\>\>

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
