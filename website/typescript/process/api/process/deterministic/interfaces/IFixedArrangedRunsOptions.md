[@solidora/process](../../index.md) / [deterministic](../index.md) / IFixedArrangedRunsOptions

# Interface: IFixedArrangedRunsOptions\<TEvent\>

What a program does is declared: only more fixed runs can be added.

## Extends

- [`IDeclaredArrangedRunsOptions`](IDeclaredArrangedRunsOptions.md)

## Type Parameters

### TEvent

`TEvent` = [`ProcessEvent`](../type-aliases/ProcessEvent.md)

## Properties

### \[runsState\]?

> `readonly` `optional` **\[runsState\]?**: `"declared"`

Type-only mark.

#### Inherited from

[`IDeclaredArrangedRunsOptions`](IDeclaredArrangedRunsOptions.md).[`[runsState]`](IDeclaredArrangedRunsOptions.md#runsstate)

## Methods

### withFixedRun()

> **withFixedRun**(`run`): `IFixedArrangedRunsOptions`\<`TEvent`\>

Adds a fixed run, for other `args` or another `input`.

#### Parameters

##### run

[`ArrangedRun`](../type-aliases/ArrangedRun.md)\<`TEvent`\>

#### Returns

`IFixedArrangedRunsOptions`\<`TEvent`\>
