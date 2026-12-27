[@solidora/process](../../index.md) / [deterministic](../index.md) / IFixedArrangedRunsOptions

# Interface: IFixedArrangedRunsOptions\<TRun\>

What a program does is declared: only more fixed runs can be added.

## Extends

- [`IDeclaredArrangedRunsOptions`](IDeclaredArrangedRunsOptions.md)

## Type Parameters

### TRun

`TRun` = [`ArrangedRun`](../type-aliases/ArrangedRun.md)

## Properties

### \[runsState\]?

> `readonly` `optional` **\[runsState\]?**: `"declared"`

Type-only mark.

#### Inherited from

[`IDeclaredArrangedRunsOptions`](IDeclaredArrangedRunsOptions.md).[`[runsState]`](IDeclaredArrangedRunsOptions.md#runsstate)

## Methods

### withFixedRun()

> **withFixedRun**(`run`): `IFixedArrangedRunsOptions`\<`TRun`\>

Adds a fixed run, for other `args` or another `input`.

#### Parameters

##### run

`TRun`

#### Returns

`IFixedArrangedRunsOptions`\<`TRun`\>
