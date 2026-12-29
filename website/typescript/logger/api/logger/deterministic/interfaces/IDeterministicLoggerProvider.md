[@solidora/logger](../../index.md) / [deterministic](../index.md) / IDeterministicLoggerProvider

# Interface: IDeterministicLoggerProvider

A logger for tests: it prints nothing, and keeps what was logged.

## Extends

- [`ILoggerProvider`](../../index/interfaces/ILoggerProvider.md)

## Properties

### debug

> `readonly` **debug**: [`LogMethod`](../../index/type-aliases/LogMethod.md)

Logs a detail that helps to find a bug.

#### Inherited from

[`ILoggerProvider`](../../index/interfaces/ILoggerProvider.md).[`debug`](../../index/interfaces/ILoggerProvider.md#debug)

***

### entries

> `readonly` **entries**: readonly [`ILogEntry`](ILogEntry.md)[]

Every message logged so far, oldest first, whether its level has a callback or not.

***

### error

> `readonly` **error**: [`LogMethod`](../../index/type-aliases/LogMethod.md)

Logs a failure.

#### Inherited from

[`ILoggerProvider`](../../index/interfaces/ILoggerProvider.md).[`error`](../../index/interfaces/ILoggerProvider.md#error)

***

### info

> `readonly` **info**: [`LogMethod`](../../index/type-aliases/LogMethod.md)

Logs a normal event.

#### Inherited from

[`ILoggerProvider`](../../index/interfaces/ILoggerProvider.md).[`info`](../../index/interfaces/ILoggerProvider.md#info)

***

### log

> `readonly` **log**: (`level`, `message`, `data?`) => `void`

Logs at a level known only at run time: the same as calling the method of that level.

#### Parameters

##### level

[`LogLevel`](../../index/type-aliases/LogLevel.md)

##### message

`string`

##### data?

`unknown`

#### Returns

`void`

#### Throws

If `level` is not a log level.

#### Inherited from

[`ILoggerProvider`](../../index/interfaces/ILoggerProvider.md).[`log`](../../index/interfaces/ILoggerProvider.md#log)

***

### trace

> `readonly` **trace**: [`LogMethod`](../../index/type-aliases/LogMethod.md)

Logs the finest details. Whether it comes with a stack trace is up to the destination.

#### Inherited from

[`ILoggerProvider`](../../index/interfaces/ILoggerProvider.md).[`trace`](../../index/interfaces/ILoggerProvider.md#trace)

***

### warn

> `readonly` **warn**: [`LogMethod`](../../index/type-aliases/LogMethod.md)

Logs something unexpected that isn't a failure.

#### Inherited from

[`ILoggerProvider`](../../index/interfaces/ILoggerProvider.md).[`warn`](../../index/interfaces/ILoggerProvider.md#warn)
