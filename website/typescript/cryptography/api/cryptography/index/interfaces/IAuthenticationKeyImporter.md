[@solidora/cryptography](../../index.md) / [index](../index.md) / IAuthenticationKeyImporter

# Interface: IAuthenticationKeyImporter

Loads stored authentication keys.

## Extended by

- [`IMessageAuthentication`](IMessageAuthentication.md)

## Methods

### importKey()

#### Call Signature

> **importKey**(`options`): `Promise`\<[`Exportable`](../type-aliases/Exportable.md)\<[`AuthenticationKey`](../type-aliases/AuthenticationKey.md)\>\>

Imports an authentication key as exportable.

##### Parameters

###### options

[`SymmetricKeySource`](../type-aliases/SymmetricKeySource.md) & `object`

##### Returns

`Promise`\<[`Exportable`](../type-aliases/Exportable.md)\<[`AuthenticationKey`](../type-aliases/AuthenticationKey.md)\>\>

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
