[@solidora/cryptography](../../index.md) / [index](../index.md) / IAuthenticationCodeVerifier

# Interface: IAuthenticationCodeVerifier

Checks message authentication codes.

## Extended by

- [`IMessageAuthentication`](IMessageAuthentication.md)

## Methods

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
