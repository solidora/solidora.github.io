[@solidora/cryptography](../../index.md) / [index](../index.md) / IHashAlgorithm

# Interface: IHashAlgorithm

A hash algorithm, also used for message authentication (HMAC). Self-contained: it calls
WebCrypto itself, so a provider can take any implementation of it.

## Properties

### authenticationKeyBits

> `readonly` **authenticationKeyBits**: `number`

Bits of the authentication keys `generateAuthenticationKey` makes (the hash block size).

***

### name

> `readonly` **name**: `string`

The algorithm name, e.g. `"SHA-256"`.

## Methods

### createAuthenticationCode()

> **createAuthenticationCode**(`key`, `data`): `Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Computes the HMAC of `data`.

#### Parameters

##### key

[`ICryptoKey`](ICryptoKey.md)

##### data

`Uint8Array`

#### Returns

`Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

***

### exportAuthenticationKey()

> **exportAuthenticationKey**(`key`, `format`): `Promise`\<`Uint8Array`\<`ArrayBufferLike`\> \| [`IJsonWebKey`](IJsonWebKey.md)\>

Exports an HMAC key.

#### Parameters

##### key

[`ICryptoKey`](ICryptoKey.md)

##### format

`"raw"` \| `"jwk"`

#### Returns

`Promise`\<`Uint8Array`\<`ArrayBufferLike`\> \| [`IJsonWebKey`](IJsonWebKey.md)\>

***

### generateAuthenticationKey()

> **generateAuthenticationKey**(`exportable`): `Promise`\<[`ICryptoKey`](ICryptoKey.md)\>

Generates an HMAC key.

#### Parameters

##### exportable

`boolean`

#### Returns

`Promise`\<[`ICryptoKey`](ICryptoKey.md)\>

***

### hash()

> **hash**(`data`): `Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Hashes `data`.

#### Parameters

##### data

`Uint8Array`

#### Returns

`Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

***

### importAuthenticationKey()

> **importAuthenticationKey**(`source`, `exportable`): `Promise`\<[`ICryptoKey`](ICryptoKey.md)\>

Imports an HMAC key.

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

***

### verifyAuthenticationCode()

> **verifyAuthenticationCode**(`key`, `data`, `code`): `Promise`\<`boolean`\>

Checks an HMAC in constant time.

#### Parameters

##### key

[`ICryptoKey`](ICryptoKey.md)

##### data

`Uint8Array`

##### code

`Uint8Array`

#### Returns

`Promise`\<`boolean`\>
