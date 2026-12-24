[@solidora/filesystem](../../index.md) / [index](../index.md) / IFilesystemProviderBuilder

# Interface: IFilesystemProviderBuilder

Starts building a native filesystem provider: pick the mode first.

## Methods

### asNative()

> **asNative**(`configure?`): [`INativeFilesystemProviderBuilder`](INativeFilesystemProviderBuilder.md)

Uses the system's filesystem, through `node:fs`. `configure` can declare files and directories
to start with, e.g. `(native) => native.withInitialEntriesFor("data", entries)`.

#### Parameters

##### configure?

(`native`) => [`INativeFilesystemOptions`](INativeFilesystemOptions.md)

#### Returns

[`INativeFilesystemProviderBuilder`](INativeFilesystemProviderBuilder.md)

#### Throws

If `configure` is not a function, or returns something other than the
options it was given.
