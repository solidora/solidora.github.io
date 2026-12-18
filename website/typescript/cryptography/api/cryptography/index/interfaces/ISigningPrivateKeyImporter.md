[@solidora/cryptography](../../index.md) / [index](../index.md) / ISigningPrivateKeyImporter

# Interface: ISigningPrivateKeyImporter

Loads stored private keys.

## Extended by

- [`ISigning`](ISigning.md)

## Methods

### importPrivateKey()

#### Call Signature

> **importPrivateKey**(`options`): `Promise`\<[`Exportable`](../type-aliases/Exportable.md)\<[`SigningPrivateKey`](../type-aliases/SigningPrivateKey.md)\>\>

Imports a private key as exportable.

##### Parameters

###### options

[`SigningPrivateKeySource`](../type-aliases/SigningPrivateKeySource.md) & `object`

##### Returns

`Promise`\<[`Exportable`](../type-aliases/Exportable.md)\<[`SigningPrivateKey`](../type-aliases/SigningPrivateKey.md)\>\>

#### Call Signature

> **importPrivateKey**(`options`): `Promise`\<[`SigningPrivateKey`](../type-aliases/SigningPrivateKey.md)\>

Imports a private key, not exportable unless asked for.

##### Parameters

###### options

[`SigningPrivateKeySource`](../type-aliases/SigningPrivateKeySource.md) & [`IExportableOption`](IExportableOption.md)

##### Returns

`Promise`\<[`SigningPrivateKey`](../type-aliases/SigningPrivateKey.md)\>

##### Throws

If the data is malformed or a JWK names another algorithm.
