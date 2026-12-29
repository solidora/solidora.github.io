[@solidora/logger](../../index.md) / [index](../index.md) / ILoggerProviderBuilder

# Interface: ILoggerProviderBuilder

Starts building a native logger provider: pick the mode first.

## Methods

### asNative()

> **asNative**(`configure`): [`INativeLoggerProviderBuilder`](INativeLoggerProviderBuilder.md)

Sends the messages to the destinations that `configure` declares, and nowhere else: a level
without one is silent. E.g. `(native) => native.withConsoleForwarding()`.

#### Parameters

##### configure

(`native`) => [`IDeclaredNativeLoggerOptions`](IDeclaredNativeLoggerOptions.md)

#### Returns

[`INativeLoggerProviderBuilder`](INativeLoggerProviderBuilder.md)

#### Throws

If `configure` is not a function, declares no destination, or returns
something other than the options it was given.
