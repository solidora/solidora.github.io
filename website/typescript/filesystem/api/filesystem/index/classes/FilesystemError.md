[@solidora/filesystem](../../index.md) / [index](../index.md) / FilesystemError

# Class: FilesystemError

The error every failed filesystem operation throws, whatever the mode.

## Extends

- `Error`

## Constructors

### Constructor

> **new FilesystemError**(`details`): `FilesystemError`

Describes the failed operation; `cause` is the system's own error, if there is one.

#### Parameters

##### details

[`IFilesystemErrorDetails`](../interfaces/IFilesystemErrorDetails.md)

#### Returns

`FilesystemError`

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

> `readonly` **name**: `"FilesystemError"` = `"FilesystemError"`

Always `"FilesystemError"`.

#### Overrides

`Error.name`

***

### operation

> `readonly` **operation**: [`FilesystemOperation`](../type-aliases/FilesystemOperation.md)

The operation that failed, e.g. `"file.read"`.

***

### path

> `readonly` **path**: `string`

The path the operation was given; for `entry.move` and `entry.copy`, the source.

***

### reason

> `readonly` **reason**: [`FilesystemErrorReason`](../type-aliases/FilesystemErrorReason.md)

Why the operation failed.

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
