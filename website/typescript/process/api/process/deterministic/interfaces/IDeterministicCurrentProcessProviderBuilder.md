[@solidora/process](../../index.md) / [deterministic](../index.md) / IDeterministicCurrentProcessProviderBuilder

# Interface: IDeterministicCurrentProcessProviderBuilder

Starts building the provider of our own program: pick the mode first.

## Methods

### asArranged()

> **asArranged**(`configure`): [`IArrangedProviderBuilder`](IArrangedProviderBuilder.md)\<[`IArrangedCurrentProcessProvider`](IArrangedCurrentProcessProvider.md)\>

Our own program receives what `configure` declares, e.g.
`(arrange) => arrange.withFixedRun({ args: ["--verbose"], input: "yes" })`.

#### Parameters

##### configure

(`arrange`) => [`IDeclaredCurrentRunOptions`](IDeclaredCurrentRunOptions.md)

#### Returns

[`IArrangedProviderBuilder`](IArrangedProviderBuilder.md)\<[`IArrangedCurrentProcessProvider`](IArrangedCurrentProcessProvider.md)\>

#### Throws

If `configure` is not a function declaring what the program receives, or
its run has a `delay` but `withTimeSource()` was not called.
