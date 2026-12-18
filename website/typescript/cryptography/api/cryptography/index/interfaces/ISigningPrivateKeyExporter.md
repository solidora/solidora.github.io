[@solidora/cryptography](../../index.md) / [index](../index.md) / ISigningPrivateKeyExporter

# Interface: ISigningPrivateKeyExporter

Reads back exportable private keys.

## Extended by

- [`ISigning`](ISigning.md)

## Methods

### exportPrivateKey()

#### Call Signature

> **exportPrivateKey**(`options`): `Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Exports the private key as PKCS#8 DER.

##### Parameters

###### options

###### format

`"pkcs8"`

###### key

[`Exportable`](../type-aliases/Exportable.md)\<[`SigningPrivateKey`](../type-aliases/SigningPrivateKey.md)\>

##### Returns

`Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

#### Call Signature

> **exportPrivateKey**(`options`): `Promise`\<[`IJsonWebKey`](IJsonWebKey.md)\>

Exports the private key as a JWK.

##### Parameters

###### options

###### format

`"jwk"`

###### key

[`Exportable`](../type-aliases/Exportable.md)\<[`SigningPrivateKey`](../type-aliases/SigningPrivateKey.md)\>

##### Returns

`Promise`\<[`IJsonWebKey`](IJsonWebKey.md)\>
