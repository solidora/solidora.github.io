[@solidora/process](../../index.md) / [index](../index.md) / ISignalSubscription

# Interface: ISignalSubscription

A handler of signals, until it is disposed of.

## Properties

### \[dispose\]

> `readonly` **\[dispose\]**: () => `void`

The same as `dispose`, for `using`.

#### Returns

`void`

***

### dispose

> `readonly` **dispose**: () => `void`

Stops handling the signals. Without any handler left, a signal has its default effect again.

#### Returns

`void`
