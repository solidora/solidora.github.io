[@solidora/cryptography](../../index.md) / [index](../index.md) / ISignatureVerifier

# Interface: ISignatureVerifier

Verifies signatures: a service holding only public keys can never sign.

## Extended by

- [`ISigning`](ISigning.md)

## Methods

### verify()

> **verify**(`options`): `Promise`\<`boolean`\>

Tells whether `signature` is a valid signature of `data` by the public key's owner.

#### Parameters

##### options

###### data

[`BytesLike`](../type-aliases/BytesLike.md)

###### publicKey

[`SigningPublicKey`](../type-aliases/SigningPublicKey.md)

###### signature

`Uint8Array`

#### Returns

`Promise`\<`boolean`\>
