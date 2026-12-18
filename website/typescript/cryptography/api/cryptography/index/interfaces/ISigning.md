[@solidora/cryptography](../../index.md) / [index](../index.md) / ISigning

# Interface: ISigning

The signing group of a provider (Ed25519 by default). Its algorithm is resolved once, on the
first call or on `assertUsable()`: the configured one if the runtime supports it, else the
first supported `withBestEffort` fallback, else an `UnsupportedAlgorithmError`.

## Extends

- [`ISigningKeyPairGenerator`](ISigningKeyPairGenerator.md)
- [`ISigningPublicKeyImporter`](ISigningPublicKeyImporter.md)
- [`ISigningPrivateKeyImporter`](ISigningPrivateKeyImporter.md)
- [`ISigningPublicKeyExporter`](ISigningPublicKeyExporter.md)
- [`ISigningPrivateKeyExporter`](ISigningPrivateKeyExporter.md)
- [`ISigner`](ISigner.md)
- [`ISignatureVerifier`](ISignatureVerifier.md)

## Properties

### algorithm

> `readonly` **algorithm**: [`ISigningAlgorithm`](ISigningAlgorithm.md)

The signing algorithm in use; compare it by identity, or store its `name` with keys and
signatures.

#### Throws

If fallbacks are configured and the algorithm is not resolved yet: call
`assertUsable()` first.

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

##### Inherited from

[`ISigningPrivateKeyExporter`](ISigningPrivateKeyExporter.md).[`exportPrivateKey`](ISigningPrivateKeyExporter.md#exportprivatekey)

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

##### Inherited from

[`ISigningPrivateKeyExporter`](ISigningPrivateKeyExporter.md).[`exportPrivateKey`](ISigningPrivateKeyExporter.md#exportprivatekey)

***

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

##### Inherited from

[`ISigningPublicKeyExporter`](ISigningPublicKeyExporter.md).[`exportPublicKey`](ISigningPublicKeyExporter.md#exportpublickey)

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

##### Inherited from

[`ISigningPublicKeyExporter`](ISigningPublicKeyExporter.md).[`exportPublicKey`](ISigningPublicKeyExporter.md#exportpublickey)

***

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

##### Inherited from

[`ISigningKeyPairGenerator`](ISigningKeyPairGenerator.md).[`generateKeyPair`](ISigningKeyPairGenerator.md#generatekeypair)

#### Call Signature

> **generateKeyPair**(`options?`): `Promise`\<[`ISigningKeyPair`](ISigningKeyPair.md)\<[`SigningPrivateKey`](../type-aliases/SigningPrivateKey.md)\>\>

Generates a key pair; the private key is not exportable unless asked for.

##### Parameters

###### options?

[`IExportableOption`](IExportableOption.md)

##### Returns

`Promise`\<[`ISigningKeyPair`](ISigningKeyPair.md)\<[`SigningPrivateKey`](../type-aliases/SigningPrivateKey.md)\>\>

##### Inherited from

[`ISigningKeyPairGenerator`](ISigningKeyPairGenerator.md).[`generateKeyPair`](ISigningKeyPairGenerator.md#generatekeypair)

***

### importPrivateKey()

#### Call Signature

> **importPrivateKey**(`options`): `Promise`\<[`Exportable`](../type-aliases/Exportable.md)\<[`SigningPrivateKey`](../type-aliases/SigningPrivateKey.md)\>\>

Imports a private key as exportable.

##### Parameters

###### options

[`SigningPrivateKeySource`](../type-aliases/SigningPrivateKeySource.md) & `object`

##### Returns

`Promise`\<[`Exportable`](../type-aliases/Exportable.md)\<[`SigningPrivateKey`](../type-aliases/SigningPrivateKey.md)\>\>

##### Inherited from

[`ISigningPrivateKeyImporter`](ISigningPrivateKeyImporter.md).[`importPrivateKey`](ISigningPrivateKeyImporter.md#importprivatekey)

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

##### Inherited from

[`ISigningPrivateKeyImporter`](ISigningPrivateKeyImporter.md).[`importPrivateKey`](ISigningPrivateKeyImporter.md#importprivatekey)

***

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

#### Inherited from

[`ISigningPublicKeyImporter`](ISigningPublicKeyImporter.md).[`importPublicKey`](ISigningPublicKeyImporter.md#importpublickey)

***

### sign()

> **sign**(`options`): `Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Signs `data` with the private key.

#### Parameters

##### options

###### data

[`BytesLike`](../type-aliases/BytesLike.md)

###### privateKey

[`SigningPrivateKey`](../type-aliases/SigningPrivateKey.md)

#### Returns

`Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

#### Inherited from

[`ISigner`](ISigner.md).[`sign`](ISigner.md#sign)

***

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

#### Inherited from

[`ISignatureVerifier`](ISignatureVerifier.md).[`verify`](ISignatureVerifier.md#verify)
