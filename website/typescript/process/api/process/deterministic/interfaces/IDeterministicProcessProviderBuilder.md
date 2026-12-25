[@solidora/process](../../index.md) / [deterministic](../index.md) / IDeterministicProcessProviderBuilder

# Interface: IDeterministicProcessProviderBuilder

Starts building a deterministic process provider: pick the mode first.

## Methods

### asArranged()

> **asArranged**(`configure`): [`IArrangedProcessProviderBuilder`](IArrangedProcessProviderBuilder.md)

Runs only the programs that `configure` declares, which never start a real one, e.g.
`(arrange) => arrange.forProcess("git", (git) => git.withFixedRun({ output: "clean" }))`.

#### Parameters

##### configure

(`arrange`) => [`IArrangedProcessOptions`](IArrangedProcessOptions.md)\<`never`\>

#### Returns

[`IArrangedProcessProviderBuilder`](IArrangedProcessProviderBuilder.md)

#### Throws

If `configure` is not a function returning the options it was given, or a
run has a `delay` but `withTimeSource()` was not called.
