[@solidora/process](../../index.md) / [deterministic](../index.md) / IDeterministicProcessProviderBuilder

# Interface: IDeterministicProcessProviderBuilder

Starts building the provider of one arranged program: pick the mode first.

## Methods

### asArranged()

> **asArranged**(`configure`): [`IArrangedProviderBuilder`](IArrangedProviderBuilder.md)\<[`IProcessProvider`](../../index/interfaces/IProcessProvider.md)\>

The program does what `configure` declares, and no real one is ever started, e.g.
`(arrange) => arrange.withFixedRun({ output: "ready" })`.

#### Parameters

##### configure

(`arrange`) => [`IDeclaredArrangedRunsOptions`](IDeclaredArrangedRunsOptions.md)

#### Returns

[`IArrangedProviderBuilder`](IArrangedProviderBuilder.md)\<[`IProcessProvider`](../../index/interfaces/IProcessProvider.md)\>

#### Throws

If `configure` is not a function declaring what the program does, or a run
has a `delay` but `withTimeSource()` was not called.
