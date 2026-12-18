[@solidora/cryptography](../../index.md) / [index](../index.md) / ISigningPublicKeyExporter

# Interface: ISigningPublicKeyExporter

Reads back public keys.

## Extended by

- [`ISigning`](ISigning.md)

## Methods

### exportPublicKey()

#### Call Signature

> **exportPublicKey**(`options`): `Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Exports the public key as raw bytes or SPKI DER.

##### Parameters

###### options

###### format

`"raw"` \| `"spki"`

###### key

[`SigningPublicKey`](../type-aliases/SigningPublicKey.md)

##### Returns

`Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

#### Call Signature

> **exportPublicKey**(`options`): `Promise`\<[`IJsonWebKey`](IJsonWebKey.md)\>

Exports the public key as a JWK.

##### Parameters

###### options

###### format

`"jwk"`

###### key

[`SigningPublicKey`](../type-aliases/SigningPublicKey.md)

##### Returns

`Promise`\<[`IJsonWebKey`](IJsonWebKey.md)\>
