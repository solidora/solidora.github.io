[@solidora/logger](../../index.md) / [index](../index.md) / INativeLoggerOptions

# Interface: INativeLoggerOptions

`asNative()`'s options, before any destination is declared.

## Extends

- [`INativeLoggerSetter`](INativeLoggerSetter.md)

## Properties

### \[nativeState\]?

> `readonly` `optional` **\[nativeState\]?**: `"none"`

Type-only mark: never set at runtime.

## Methods

### withConsoleForwarding()

> **withConsoleForwarding**(`options?`): [`IDeclaredNativeLoggerOptions`](IDeclaredNativeLoggerOptions.md)

Also calls the console method of the same name as the level, before the callback if there is
one. Without data, the console gets the message alone. The last call wins.

#### Parameters

##### options?

[`IConsoleForwardingOptions`](IConsoleForwardingOptions.md)

#### Returns

[`IDeclaredNativeLoggerOptions`](IDeclaredNativeLoggerOptions.md)

#### Throws

If `options.levels` is not a list of log levels.

#### Throws

If `options.levels` is empty.

#### Inherited from

[`INativeLoggerSetter`](INativeLoggerSetter.md).[`withConsoleForwarding`](INativeLoggerSetter.md#withconsoleforwarding)

***

### withDebug()

> **withDebug**(`callback`): [`IDeclaredNativeLoggerOptions`](IDeclaredNativeLoggerOptions.md)

Calls `callback` for each `debug` message.

#### Parameters

##### callback

[`LogCallback`](../type-aliases/LogCallback.md)

#### Returns

[`IDeclaredNativeLoggerOptions`](IDeclaredNativeLoggerOptions.md)

#### Throws

If `callback` is not a function.

#### Inherited from

[`INativeLoggerSetter`](INativeLoggerSetter.md).[`withDebug`](INativeLoggerSetter.md#withdebug)

***

### withError()

> **withError**(`callback`): [`IDeclaredNativeLoggerOptions`](IDeclaredNativeLoggerOptions.md)

Calls `callback` for each `error` message.

#### Parameters

##### callback

[`LogCallback`](../type-aliases/LogCallback.md)

#### Returns

[`IDeclaredNativeLoggerOptions`](IDeclaredNativeLoggerOptions.md)

#### Throws

If `callback` is not a function.

#### Inherited from

[`INativeLoggerSetter`](INativeLoggerSetter.md).[`withError`](INativeLoggerSetter.md#witherror)

***

### withInfo()

> **withInfo**(`callback`): [`IDeclaredNativeLoggerOptions`](IDeclaredNativeLoggerOptions.md)

Calls `callback` for each `info` message.

#### Parameters

##### callback

[`LogCallback`](../type-aliases/LogCallback.md)

#### Returns

[`IDeclaredNativeLoggerOptions`](IDeclaredNativeLoggerOptions.md)

#### Throws

If `callback` is not a function.

#### Inherited from

[`INativeLoggerSetter`](INativeLoggerSetter.md).[`withInfo`](INativeLoggerSetter.md#withinfo)

***

### withLog()

> **withLog**(`callback`): [`IDeclaredNativeLoggerOptions`](IDeclaredNativeLoggerOptions.md)

Calls `callback` for each message of every level without a callback of its own: never both for
the same message.

#### Parameters

##### callback

[`LogDefaultCallback`](../type-aliases/LogDefaultCallback.md)

#### Returns

[`IDeclaredNativeLoggerOptions`](IDeclaredNativeLoggerOptions.md)

#### Throws

If `callback` is not a function.

#### Inherited from

[`INativeLoggerSetter`](INativeLoggerSetter.md).[`withLog`](INativeLoggerSetter.md#withlog)

***

### withTrace()

> **withTrace**(`callback`): [`IDeclaredNativeLoggerOptions`](IDeclaredNativeLoggerOptions.md)

Calls `callback` for each `trace` message.

#### Parameters

##### callback

[`LogCallback`](../type-aliases/LogCallback.md)

#### Returns

[`IDeclaredNativeLoggerOptions`](IDeclaredNativeLoggerOptions.md)

#### Throws

If `callback` is not a function.

#### Inherited from

[`INativeLoggerSetter`](INativeLoggerSetter.md).[`withTrace`](INativeLoggerSetter.md#withtrace)

***

### withWarn()

> **withWarn**(`callback`): [`IDeclaredNativeLoggerOptions`](IDeclaredNativeLoggerOptions.md)

Calls `callback` for each `warn` message.

#### Parameters

##### callback

[`LogCallback`](../type-aliases/LogCallback.md)

#### Returns

[`IDeclaredNativeLoggerOptions`](IDeclaredNativeLoggerOptions.md)

#### Throws

If `callback` is not a function.

#### Inherited from

[`INativeLoggerSetter`](INativeLoggerSetter.md).[`withWarn`](INativeLoggerSetter.md#withwarn)
