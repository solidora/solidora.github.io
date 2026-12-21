[@solidora/cryptography](../../index.md) / [index](../index.md) / IEncryptionAlgorithm

# Interface: IEncryptionAlgorithm

An authenticated encryption algorithm, self-contained like `IHashAlgorithm`.

## Properties

### keyBytes

> `readonly` **keyBytes**: `number`

Length of a raw key in bytes.

***

### name

> `readonly` **name**: `string`

The algorithm name, e.g. `"AES-256-GCM"`.

***

### nonceBytes

> `readonly` **nonceBytes**: `number`

Length of a nonce in bytes.

## Methods

### decrypt()

> **decrypt**(`input`): `Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Decrypts; rejects when the data, key, nonce or associated data don't match.

#### Parameters

##### input

[`ICipherInput`](ICipherInput.md)

#### Returns

`Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

***

### encrypt()

> **encrypt**(`input`): `Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Encrypts; the result ends with the authentication tag.

#### Parameters

##### input

[`ICipherInput`](ICipherInput.md)

#### Returns

`Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

***

### exportKey()

> **exportKey**(`key`, `format`): `Promise`\<`Uint8Array`\<`ArrayBufferLike`\> \| [`IJsonWebKey`](IJsonWebKey.md)\>

Exports a key.

#### Parameters

##### key

[`ICryptoKey`](ICryptoKey.md)

##### format

`"raw"` \| `"jwk"`

#### Returns

`Promise`\<`Uint8Array`\<`ArrayBufferLike`\> \| [`IJsonWebKey`](IJsonWebKey.md)\>

***

### generateKey()

> **generateKey**(`exportable`): `Promise`\<[`ICryptoKey`](ICryptoKey.md)\>

Generates a key.

#### Parameters

##### exportable

`boolean`

#### Returns

`Promise`\<[`ICryptoKey`](ICryptoKey.md)\>

***

### importKey()

> **importKey**(`source`, `exportable`): `Promise`\<[`ICryptoKey`](ICryptoKey.md)\>

Imports a key.

#### Parameters

##### source

[`SymmetricKeySource`](../type-aliases/SymmetricKeySource.md)

##### exportable

`boolean`

#### Returns

`Promise`\<[`ICryptoKey`](ICryptoKey.md)\>

***

### isSupported()

> **isSupported**(): `Promise`\<`boolean`\>

Tells whether this runtime can use the algorithm.

#### Returns

`Promise`\<`boolean`\>
