[@solidora/logger](../../index.md) / [deterministic](../index.md) / IDeterministicLoggerProviderBuilder

# Interface: IDeterministicLoggerProviderBuilder

Starts building a deterministic logger provider: pick the mode first.

## Methods

### asArranged()

> **asArranged**(`configure?`): [`IArrangedLoggerProviderBuilder`](IArrangedLoggerProviderBuilder.md)

Keeps every message in `entries`, and calls the callbacks that `configure` declares, if any,
e.g. `(arrange) => arrange.withError(() => ++errorCount)`.

#### Parameters

##### configure?

(`arrange`) => [`IArrangedLoggerOptions`](IArrangedLoggerOptions.md)

#### Returns

[`IArrangedLoggerProviderBuilder`](IArrangedLoggerProviderBuilder.md)

#### Throws

If `configure` is not a function, or returns something other than the
options it was given.
