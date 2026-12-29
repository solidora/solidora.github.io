[@solidora/logger](../../index.md) / [index](../index.md) / ILogCallbackSetter

# Interface: ILogCallbackSetter\<TOptions\>

Declares callbacks. For the same level, the last one declared wins.

## Extended by

- [`INativeLoggerSetter`](INativeLoggerSetter.md)
- [`IArrangedLoggerOptions`](../../deterministic/interfaces/IArrangedLoggerOptions.md)

## Type Parameters

### TOptions

`TOptions`

## Methods

### withDebug()

> **withDebug**(`callback`): `TOptions`

Calls `callback` for each `debug` message.

#### Parameters

##### callback

[`LogCallback`](../type-aliases/LogCallback.md)

#### Returns

`TOptions`

#### Throws

If `callback` is not a function.

***

### withError()

> **withError**(`callback`): `TOptions`

Calls `callback` for each `error` message.

#### Parameters

##### callback

[`LogCallback`](../type-aliases/LogCallback.md)

#### Returns

`TOptions`

#### Throws

If `callback` is not a function.

***

### withInfo()

> **withInfo**(`callback`): `TOptions`

Calls `callback` for each `info` message.

#### Parameters

##### callback

[`LogCallback`](../type-aliases/LogCallback.md)

#### Returns

`TOptions`

#### Throws

If `callback` is not a function.

***

### withLog()

> **withLog**(`callback`): `TOptions`

Calls `callback` for each message of every level without a callback of its own: never both for
the same message.

#### Parameters

##### callback

[`LogDefaultCallback`](../type-aliases/LogDefaultCallback.md)

#### Returns

`TOptions`

#### Throws

If `callback` is not a function.

***

### withTrace()

> **withTrace**(`callback`): `TOptions`

Calls `callback` for each `trace` message.

#### Parameters

##### callback

[`LogCallback`](../type-aliases/LogCallback.md)

#### Returns

`TOptions`

#### Throws

If `callback` is not a function.

***

### withWarn()

> **withWarn**(`callback`): `TOptions`

Calls `callback` for each `warn` message.

#### Parameters

##### callback

[`LogCallback`](../type-aliases/LogCallback.md)

#### Returns

`TOptions`

#### Throws

If `callback` is not a function.
