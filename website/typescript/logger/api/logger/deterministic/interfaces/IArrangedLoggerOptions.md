[@solidora/logger](../../index.md) / [deterministic](../index.md) / IArrangedLoggerOptions

# Interface: IArrangedLoggerOptions

`asArranged()`'s options. A callback runs once the entry is kept: one that throws doesn't lose it.

## Extends

- [`ILogCallbackSetter`](../../index/interfaces/ILogCallbackSetter.md)\<`IArrangedLoggerOptions`\>

## Methods

### withDebug()

> **withDebug**(`callback`): `IArrangedLoggerOptions`

Calls `callback` for each `debug` message.

#### Parameters

##### callback

[`LogCallback`](../../index/type-aliases/LogCallback.md)

#### Returns

`IArrangedLoggerOptions`

#### Throws

If `callback` is not a function.

#### Inherited from

[`ILogCallbackSetter`](../../index/interfaces/ILogCallbackSetter.md).[`withDebug`](../../index/interfaces/ILogCallbackSetter.md#withdebug)

***

### withError()

> **withError**(`callback`): `IArrangedLoggerOptions`

Calls `callback` for each `error` message.

#### Parameters

##### callback

[`LogCallback`](../../index/type-aliases/LogCallback.md)

#### Returns

`IArrangedLoggerOptions`

#### Throws

If `callback` is not a function.

#### Inherited from

[`ILogCallbackSetter`](../../index/interfaces/ILogCallbackSetter.md).[`withError`](../../index/interfaces/ILogCallbackSetter.md#witherror)

***

### withInfo()

> **withInfo**(`callback`): `IArrangedLoggerOptions`

Calls `callback` for each `info` message.

#### Parameters

##### callback

[`LogCallback`](../../index/type-aliases/LogCallback.md)

#### Returns

`IArrangedLoggerOptions`

#### Throws

If `callback` is not a function.

#### Inherited from

[`ILogCallbackSetter`](../../index/interfaces/ILogCallbackSetter.md).[`withInfo`](../../index/interfaces/ILogCallbackSetter.md#withinfo)

***

### withLog()

> **withLog**(`callback`): `IArrangedLoggerOptions`

Calls `callback` for each message of every level without a callback of its own: never both for
the same message.

#### Parameters

##### callback

[`LogDefaultCallback`](../../index/type-aliases/LogDefaultCallback.md)

#### Returns

`IArrangedLoggerOptions`

#### Throws

If `callback` is not a function.

#### Inherited from

[`ILogCallbackSetter`](../../index/interfaces/ILogCallbackSetter.md).[`withLog`](../../index/interfaces/ILogCallbackSetter.md#withlog)

***

### withTrace()

> **withTrace**(`callback`): `IArrangedLoggerOptions`

Calls `callback` for each `trace` message.

#### Parameters

##### callback

[`LogCallback`](../../index/type-aliases/LogCallback.md)

#### Returns

`IArrangedLoggerOptions`

#### Throws

If `callback` is not a function.

#### Inherited from

[`ILogCallbackSetter`](../../index/interfaces/ILogCallbackSetter.md).[`withTrace`](../../index/interfaces/ILogCallbackSetter.md#withtrace)

***

### withWarn()

> **withWarn**(`callback`): `IArrangedLoggerOptions`

Calls `callback` for each `warn` message.

#### Parameters

##### callback

[`LogCallback`](../../index/type-aliases/LogCallback.md)

#### Returns

`IArrangedLoggerOptions`

#### Throws

If `callback` is not a function.

#### Inherited from

[`ILogCallbackSetter`](../../index/interfaces/ILogCallbackSetter.md).[`withWarn`](../../index/interfaces/ILogCallbackSetter.md#withwarn)
