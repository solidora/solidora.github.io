[@solidora/cryptography](../../index.md) / [index](../index.md) / ISigningAlgorithm

# Interface: ISigningAlgorithm

A signing algorithm, self-contained like `IHashAlgorithm`.

## Properties

### name

> `readonly` **name**: `string`

The algorithm name, e.g. `"Ed25519"`.

## Methods

### exportPrivateKey()

> **exportPrivateKey**(`key`, `format`): `Promise`\<`Uint8Array`\<`ArrayBufferLike`\> \| [`IJsonWebKey`](IJsonWebKey.md)\>

Exports a private key.

#### Parameters

##### key

[`ICryptoKey`](ICryptoKey.md)

##### format

`"jwk"` \| `"pkcs8"`

#### Returns

`Promise`\<`Uint8Array`\<`ArrayBufferLike`\> \| [`IJsonWebKey`](IJsonWebKey.md)\>

***

### exportPublicKey()

> **exportPublicKey**(`key`, `format`): `Promise`\<`Uint8Array`\<`ArrayBufferLike`\> \| [`IJsonWebKey`](IJsonWebKey.md)\>

Exports a public key.

#### Parameters

##### key

[`ICryptoKey`](ICryptoKey.md)

##### format

`"raw"` \| `"jwk"` \| `"spki"`

#### Returns

`Promise`\<`Uint8Array`\<`ArrayBufferLike`\> \| [`IJsonWebKey`](IJsonWebKey.md)\>

***

### generateKeyPair()

> **generateKeyPair**(`exportable`): `Promise`\<\{ `privateKey`: [`ICryptoKey`](ICryptoKey.md); `publicKey`: [`ICryptoKey`](ICryptoKey.md); \}\>

Generates a key pair; `exportable` applies to the private key.

#### Parameters

##### exportable

`boolean`

#### Returns

`Promise`\<\{ `privateKey`: [`ICryptoKey`](ICryptoKey.md); `publicKey`: [`ICryptoKey`](ICryptoKey.md); \}\>

***

### importPrivateKey()

> **importPrivateKey**(`source`, `exportable`): `Promise`\<[`ICryptoKey`](ICryptoKey.md)\>

Imports a private key.

#### Parameters

##### source

[`SigningPrivateKeySource`](../type-aliases/SigningPrivateKeySource.md)

##### exportable

`boolean`

#### Returns

`Promise`\<[`ICryptoKey`](ICryptoKey.md)\>

***

### importPublicKey()

> **importPublicKey**(`source`): `Promise`\<[`ICryptoKey`](ICryptoKey.md)\>

Imports a public key.

#### Parameters

##### source

[`SigningPublicKeySource`](../type-aliases/SigningPublicKeySource.md)

#### Returns

`Promise`\<[`ICryptoKey`](ICryptoKey.md)\>

***

### isSupported()

> **isSupported**(): `Promise`\<`boolean`\>

Tells whether this runtime can use the algorithm.

#### Returns

`Promise`\<`boolean`\>

***

### sign()

> **sign**(`privateKey`, `data`): `Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Signs `data`.

#### Parameters

##### privateKey

[`ICryptoKey`](ICryptoKey.md)

##### data

`Uint8Array`

#### Returns

`Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

***

### verify()

> **verify**(`publicKey`, `data`, `signature`): `Promise`\<`boolean`\>

Verifies a signature of `data`.

#### Parameters

##### publicKey

[`ICryptoKey`](ICryptoKey.md)

##### data

`Uint8Array`

##### signature

`Uint8Array`

#### Returns

`Promise`\<`boolean`\>
