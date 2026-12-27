[@solidora/process](../../index.md) / [deterministic](../index.md) / ProcessExitInterruption

# Class: ProcessExitInterruption

What `current.exit()` throws in tests, to stop the code where it would end in production. It is
no failure: it extends `Error` for its stack, and for test runners to show it well.

## Extends

- `Error`

## Constructors

### Constructor

> **new ProcessExitInterruption**(`exitCode`): `ProcessExitInterruption`

Tells that the program ended with `exitCode`.

#### Parameters

##### exitCode

`number`

#### Returns

`ProcessExitInterruption`

#### Overrides

`Error.constructor`

## Properties

### cause?

> `optional` **cause?**: `unknown`

#### Inherited from

`Error.cause`

***

### exitCode

> `readonly` **exitCode**: `number`

How the program ended: what `exit()` was given, or 128 + the number of a signal.

***

### message

> **message**: `string`

#### Inherited from

`Error.message`

***

### name

> `readonly` **name**: `"ProcessExitInterruption"` = `"ProcessExitInterruption"`

Always `"ProcessExitInterruption"`.

#### Overrides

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
