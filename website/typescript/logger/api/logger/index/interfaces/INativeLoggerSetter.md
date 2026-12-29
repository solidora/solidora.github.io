[@solidora/logger](../../index.md) / [index](../index.md) / INativeLoggerSetter

# Interface: INativeLoggerSetter

The destinations that `asNative()` can declare.

## Extends

- [`ILogCallbackSetter`](ILogCallbackSetter.md)\<[`IDeclaredNativeLoggerOptions`](IDeclaredNativeLoggerOptions.md)\>

## Extended by

- [`IDeclaredNativeLoggerOptions`](IDeclaredNativeLoggerOptions.md)
- [`INativeLoggerOptions`](INativeLoggerOptions.md)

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

[`ILogCallbackSetter`](ILogCallbackSetter.md).[`withDebug`](ILogCallbackSetter.md#withdebug)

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

[`ILogCallbackSetter`](ILogCallbackSetter.md).[`withError`](ILogCallbackSetter.md#witherror)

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

[`ILogCallbackSetter`](ILogCallbackSetter.md).[`withInfo`](ILogCallbackSetter.md#withinfo)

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

[`ILogCallbackSetter`](ILogCallbackSetter.md).[`withLog`](ILogCallbackSetter.md#withlog)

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

[`ILogCallbackSetter`](ILogCallbackSetter.md).[`withTrace`](ILogCallbackSetter.md#withtrace)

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

[`ILogCallbackSetter`](ILogCallbackSetter.md).[`withWarn`](ILogCallbackSetter.md#withwarn)
