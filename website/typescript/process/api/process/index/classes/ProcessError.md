[@solidora/process](../../index.md) / [index](../index.md) / ProcessError

# Class: ProcessError

The error thrown for a program that can't be started, whatever the mode.

## Extends

- `Error`

## Constructors

### Constructor

> **new ProcessError**(`__namedParameters`): `ProcessError`

Describes the failed start; `cause` is the system's own error, if there is one.

#### Parameters

##### \_\_namedParameters

[`IProcessErrorDetails`](../interfaces/IProcessErrorDetails.md)

#### Returns

`ProcessError`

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

> `readonly` **name**: `"ProcessError"` = `"ProcessError"`

Always `"ProcessError"`.

#### Overrides

`Error.name`

***

### program

> `readonly` **program**: `string`

The program, as it was given.

***

### reason

> `readonly` **reason**: [`ProcessErrorReason`](../type-aliases/ProcessErrorReason.md)

Why the program couldn't be started.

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
