[@solidora/cryptography](../../index.md) / [index](../index.md) / IMessageAuthentication

# Interface: IMessageAuthentication

The message authentication group of a provider (HMAC over the hash algorithm).

## Extends

- [`IAuthenticationKeyGenerator`](IAuthenticationKeyGenerator.md)
- [`IAuthenticationKeyImporter`](IAuthenticationKeyImporter.md)
- [`IAuthenticationKeyExporter`](IAuthenticationKeyExporter.md)
- [`IAuthenticationCodeCreator`](IAuthenticationCodeCreator.md)
- [`IAuthenticationCodeVerifier`](IAuthenticationCodeVerifier.md)

## Properties

### algorithm

> `readonly` **algorithm**: [`IHashAlgorithm`](IHashAlgorithm.md)

The hash algorithm behind HMAC.

## Methods

### create()

> **create**(`options`): `Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Creates the authentication code of `data`.

#### Parameters

##### options

###### data

[`BytesLike`](../type-aliases/BytesLike.md)

###### key

[`AuthenticationKey`](../type-aliases/AuthenticationKey.md)

#### Returns

`Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

#### Inherited from

[`IAuthenticationCodeCreator`](IAuthenticationCodeCreator.md).[`create`](IAuthenticationCodeCreator.md#create)

***

### exportKey()

#### Call Signature

> **exportKey**(`options`): `Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Exports the raw key bytes.

##### Parameters

###### options

###### format

`"raw"`

###### key

[`Exportable`](../type-aliases/Exportable.md)\<[`AuthenticationKey`](../type-aliases/AuthenticationKey.md)\>

##### Returns

`Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

##### Inherited from

[`IAuthenticationKeyExporter`](IAuthenticationKeyExporter.md).[`exportKey`](IAuthenticationKeyExporter.md#exportkey)

#### Call Signature

> **exportKey**(`options`): `Promise`\<[`IJsonWebKey`](IJsonWebKey.md)\>

Exports the key as a JWK.

##### Parameters

###### options

###### format

`"jwk"`

###### key

[`Exportable`](../type-aliases/Exportable.md)\<[`AuthenticationKey`](../type-aliases/AuthenticationKey.md)\>

##### Returns

`Promise`\<[`IJsonWebKey`](IJsonWebKey.md)\>

##### Inherited from

[`IAuthenticationKeyExporter`](IAuthenticationKeyExporter.md).[`exportKey`](IAuthenticationKeyExporter.md#exportkey)

***

### generateKey()

#### Call Signature

> **generateKey**(`options`): `Promise`\<[`Exportable`](../type-aliases/Exportable.md)\<[`AuthenticationKey`](../type-aliases/AuthenticationKey.md)\>\>

Generates an exportable authentication key.

##### Parameters

###### options

###### exportable

`true`

##### Returns

`Promise`\<[`Exportable`](../type-aliases/Exportable.md)\<[`AuthenticationKey`](../type-aliases/AuthenticationKey.md)\>\>

##### Inherited from

[`IAuthenticationKeyGenerator`](IAuthenticationKeyGenerator.md).[`generateKey`](IAuthenticationKeyGenerator.md#generatekey)

#### Call Signature

> **generateKey**(`options?`): `Promise`\<[`AuthenticationKey`](../type-aliases/AuthenticationKey.md)\>

Generates an authentication key, not exportable unless asked for.

##### Parameters

###### options?

[`IExportableOption`](IExportableOption.md)

##### Returns

`Promise`\<[`AuthenticationKey`](../type-aliases/AuthenticationKey.md)\>

##### Inherited from

[`IAuthenticationKeyGenerator`](IAuthenticationKeyGenerator.md).[`generateKey`](IAuthenticationKeyGenerator.md#generatekey)

***

### importKey()

#### Call Signature

> **importKey**(`options`): `Promise`\<[`Exportable`](../type-aliases/Exportable.md)\<[`AuthenticationKey`](../type-aliases/AuthenticationKey.md)\>\>

Imports an authentication key as exportable.

##### Parameters

###### options

[`SymmetricKeySource`](../type-aliases/SymmetricKeySource.md) & `object`

##### Returns

`Promise`\<[`Exportable`](../type-aliases/Exportable.md)\<[`AuthenticationKey`](../type-aliases/AuthenticationKey.md)\>\>

##### Inherited from

[`IAuthenticationKeyImporter`](IAuthenticationKeyImporter.md).[`importKey`](IAuthenticationKeyImporter.md#importkey)

#### Call Signature

> **importKey**(`options`): `Promise`\<[`AuthenticationKey`](../type-aliases/AuthenticationKey.md)\>

Imports an authentication key, not exportable unless asked for.

##### Parameters

###### options

[`SymmetricKeySource`](../type-aliases/SymmetricKeySource.md) & [`IExportableOption`](IExportableOption.md)

##### Returns

`Promise`\<[`AuthenticationKey`](../type-aliases/AuthenticationKey.md)\>

##### Throws

If the data is malformed or a JWK names another algorithm.

##### Inherited from

[`IAuthenticationKeyImporter`](IAuthenticationKeyImporter.md).[`importKey`](IAuthenticationKeyImporter.md#importkey)

***

### verify()

> **verify**(`options`): `Promise`\<`boolean`\>

Tells whether `code` authenticates `data`, comparing in constant time.

#### Parameters

##### options

###### code

`Uint8Array`

###### data

[`BytesLike`](../type-aliases/BytesLike.md)

###### key

[`AuthenticationKey`](../type-aliases/AuthenticationKey.md)

#### Returns

`Promise`\<`boolean`\>

#### Inherited from

[`IAuthenticationCodeVerifier`](IAuthenticationCodeVerifier.md).[`verify`](IAuthenticationCodeVerifier.md#verify)
