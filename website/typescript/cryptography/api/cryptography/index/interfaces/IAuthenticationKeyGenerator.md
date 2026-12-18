[@solidora/cryptography](../../index.md) / [index](../index.md) / IAuthenticationKeyGenerator

# Interface: IAuthenticationKeyGenerator

Makes authentication keys.

## Extended by

- [`IMessageAuthentication`](IMessageAuthentication.md)

## Methods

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

#### Call Signature

> **generateKey**(`options?`): `Promise`\<[`AuthenticationKey`](../type-aliases/AuthenticationKey.md)\>

Generates an authentication key, not exportable unless asked for.

##### Parameters

###### options?

[`IExportableOption`](IExportableOption.md)

##### Returns

`Promise`\<[`AuthenticationKey`](../type-aliases/AuthenticationKey.md)\>
