[@solidora/cryptography](../../index.md) / [index](../index.md) / IAuthenticationKeyExporter

# Interface: IAuthenticationKeyExporter

Reads back exportable authentication keys.

## Extended by

- [`IMessageAuthentication`](IMessageAuthentication.md)

## Methods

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
