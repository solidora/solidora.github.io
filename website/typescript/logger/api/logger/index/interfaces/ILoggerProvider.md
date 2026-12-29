[@solidora/logger](../../index.md) / [index](../index.md) / ILoggerProvider

# Interface: ILoggerProvider

Logs messages. Each method also works detached: `const { error } = logger`.

## Extended by

- [`IDeterministicLoggerProvider`](../../deterministic/interfaces/IDeterministicLoggerProvider.md)

## Properties

### debug

> `readonly` **debug**: [`LogMethod`](../type-aliases/LogMethod.md)

Logs a detail that helps to find a bug.

***

### error

> `readonly` **error**: [`LogMethod`](../type-aliases/LogMethod.md)

Logs a failure.

***

### info

> `readonly` **info**: [`LogMethod`](../type-aliases/LogMethod.md)

Logs a normal event.

***

### log

> `readonly` **log**: (`level`, `message`, `data?`) => `void`

Logs at a level known only at run time: the same as calling the method of that level.

#### Parameters

##### level

[`LogLevel`](../type-aliases/LogLevel.md)

##### message

`string`

##### data?

`unknown`

#### Returns

`void`

#### Throws

If `level` is not a log level.

***

### trace

> `readonly` **trace**: [`LogMethod`](../type-aliases/LogMethod.md)

Logs the finest details. Whether it comes with a stack trace is up to the destination.

***

### warn

> `readonly` **warn**: [`LogMethod`](../type-aliases/LogMethod.md)

Logs something unexpected that isn't a failure.
