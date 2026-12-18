[@solidora/cryptography](../../index.md) / [index](../index.md) / IEncryptionKeyGenerator

# Interface: IEncryptionKeyGenerator

Makes encryption keys.

## Extended by

- [`IEncryption`](IEncryption.md)

## Methods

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

#### Call Signature

> **generateKey**(`options?`): `Promise`\<[`EncryptionKey`](../type-aliases/EncryptionKey.md)\>

Generates an encryption key, not exportable unless asked for.

##### Parameters

###### options?

[`IExportableOption`](IExportableOption.md)

##### Returns

`Promise`\<[`EncryptionKey`](../type-aliases/EncryptionKey.md)\>
