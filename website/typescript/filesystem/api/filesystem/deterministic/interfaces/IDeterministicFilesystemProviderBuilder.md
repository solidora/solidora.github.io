[@solidora/filesystem](../../index.md) / [deterministic](../index.md) / IDeterministicFilesystemProviderBuilder

# Interface: IDeterministicFilesystemProviderBuilder

Starts building a deterministic filesystem provider: pick the mode first.

## Methods

### asArranged()

> **asArranged**(`configure?`): [`IArrangedFilesystemProviderBuilder`](IArrangedFilesystemProviderBuilder.md)

Keeps every file in memory, with "/" paths on every system. `configure` declares what it holds
at first and what fails, e.g. `(arrange) => arrange.withInitialEntriesFor("/data", entries)`.

#### Parameters

##### configure?

(`arrange`) => [`IArrangedFilesystemOptions`](IArrangedFilesystemOptions.md)

#### Returns

[`IArrangedFilesystemProviderBuilder`](IArrangedFilesystemProviderBuilder.md)

#### Throws

If `configure` is not a function, or returns something other than the
options it was given.
