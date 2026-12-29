[@solidora/logger](../../index.md) / [deterministic](../index.md) / ILogEntry

# Interface: ILogEntry

A message that was logged.

## Properties

### data?

> `readonly` `optional` **data?**: `unknown`

Absent when the call gave no data. The same object as in the call, not a copy.

***

### level

> `readonly` **level**: [`LogLevel`](../../index/type-aliases/LogLevel.md)

The level it was logged at, whether through its own method or `log()`.

***

### message

> `readonly` **message**: `string`

The message.
