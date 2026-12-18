[@solidora/cryptography](../../index.md) / [index](../index.md) / DecryptionError

# Class: DecryptionError

Decryption failed: tampered data, or a wrong key, nonce or associated data.

## Extends

- `Error`

## Constructors

### Constructor

> **new DecryptionError**(`cause`): `DecryptionError`

Wraps the runtime's own error as `cause`.

#### Parameters

##### cause

`unknown`

#### Returns

`DecryptionError`

#### Overrides

`Error.constructor`

## Properties

### cause?

> `optional` **cause?**: `unknown`

#### Inherited from

`Error.cause`

***

### message

> **message**: `string`

#### Inherited from

`Error.message`

***

### name

> **name**: `string`

#### Inherited from

`Error.name`

***

### stack?

> `optional` **stack?**: `string`

#### Inherited from

`Error.stack`

## Methods

### isError()

> `static` **isError**(`error`): `error is Error`

Indicates whether the argument provided is a built-in Error instance or not.

#### Parameters

##### error

`unknown`

#### Returns

`error is Error`

#### Inherited from

`Error.isError`
