[@solidora/process](../../index.md) / [deterministic](../index.md) / IDeterministicProcessRunnerProviderBuilder

# Interface: IDeterministicProcessRunnerProviderBuilder

Starts building the provider of several arranged programs: pick the mode first.

## Methods

### asArranged()

> **asArranged**(`configure`): [`IArrangedProviderBuilder`](IArrangedProviderBuilder.md)\<[`IProcessRunnerProvider`](../../index/interfaces/IProcessRunnerProvider.md)\>

Runs only the programs that `configure` declares, which never start a real one, e.g.
`(arrange) => arrange.forProcess("git", (git) => git.withFixedRun({ output: "clean" }))`.

#### Parameters

##### configure

(`arrange`) => [`IArrangedProcessRunnerOptions`](IArrangedProcessRunnerOptions.md)\<`never`\>

#### Returns

[`IArrangedProviderBuilder`](IArrangedProviderBuilder.md)\<[`IProcessRunnerProvider`](../../index/interfaces/IProcessRunnerProvider.md)\>

#### Throws

If `configure` is not a function returning the options it was given, or a
run has a `delay` but `withTimeSource()` was not called.
