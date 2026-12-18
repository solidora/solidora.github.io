[@solidora/cryptography](../../index.md) / [index](../index.md) / IAuthenticationCodeCreator

# Interface: IAuthenticationCodeCreator

Creates message authentication codes.

## Extended by

- [`IMessageAuthentication`](IMessageAuthentication.md)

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
