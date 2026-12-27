[@solidora/process](../../index.md) / [deterministic](../index.md) / ICurrentRunOptions

# Interface: ICurrentRunOptions\<TEvent\>

What our own program receives, to declare.

## Extended by

- [`IArrangedCurrentProcessOptions`](IArrangedCurrentProcessOptions.md)

## Type Parameters

### TEvent

`TEvent` = [`ProcessEvent`](../type-aliases/ProcessEvent.md)

## Properties

### \[currentRunState\]?

> `readonly` `optional` **\[currentRunState\]?**: `"none"`

Type-only mark: declaring nothing doesn't compile.

## Methods

### withFixedRun()

> **withFixedRun**(`run`): [`IDeclaredCurrentRunOptions`](IDeclaredCurrentRunOptions.md)

The run of our own program. A provider has only one: create another provider for another run.

#### Parameters

##### run

[`CurrentRun`](../type-aliases/CurrentRun.md)\<`TEvent`\>

#### Returns

[`IDeclaredCurrentRunOptions`](IDeclaredCurrentRunOptions.md)

#### Throws

If `run` is invalid.
