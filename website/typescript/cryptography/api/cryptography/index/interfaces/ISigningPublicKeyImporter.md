[@solidora/cryptography](../../index.md) / [index](../index.md) / ISigningPublicKeyImporter

# Interface: ISigningPublicKeyImporter

Loads stored public keys: all a verifying service needs.

## Extended by

- [`ISigning`](ISigning.md)

## Methods

### importPublicKey()

> **importPublicKey**(`options`): `Promise`\<[`SigningPublicKey`](../type-aliases/SigningPublicKey.md)\>

Imports a public key.

#### Parameters

##### options

[`SigningPublicKeySource`](../type-aliases/SigningPublicKeySource.md)

#### Returns

`Promise`\<[`SigningPublicKey`](../type-aliases/SigningPublicKey.md)\>

#### Throws

If the data is malformed or a JWK names another algorithm.
