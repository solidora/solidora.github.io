[@solidora/cryptography](../../index.md) / [index](../index.md) / ISigningKeyPairGenerator

# Interface: ISigningKeyPairGenerator

Makes signing key pairs.

## Extended by

- [`ISigning`](ISigning.md)

## Methods

### generateKeyPair()

#### Call Signature

> **generateKeyPair**(`options`): `Promise`\<[`ISigningKeyPair`](ISigningKeyPair.md)\<[`Exportable`](../type-aliases/Exportable.md)\<[`SigningPrivateKey`](../type-aliases/SigningPrivateKey.md)\>\>\>

Generates a key pair whose private key is exportable.

##### Parameters

###### options

###### exportable

`true`

##### Returns

`Promise`\<[`ISigningKeyPair`](ISigningKeyPair.md)\<[`Exportable`](../type-aliases/Exportable.md)\<[`SigningPrivateKey`](../type-aliases/SigningPrivateKey.md)\>\>\>

#### Call Signature

> **generateKeyPair**(`options?`): `Promise`\<[`ISigningKeyPair`](ISigningKeyPair.md)\<[`SigningPrivateKey`](../type-aliases/SigningPrivateKey.md)\>\>

Generates a key pair; the private key is not exportable unless asked for.

##### Parameters

###### options?

[`IExportableOption`](IExportableOption.md)

##### Returns

`Promise`\<[`ISigningKeyPair`](ISigningKeyPair.md)\<[`SigningPrivateKey`](../type-aliases/SigningPrivateKey.md)\>\>
