[@solidora/filesystem](../../index.md) / [index](../index.md) / IFilesystemProviderBuilder

# Interface: IFilesystemProviderBuilder

Starts building a native filesystem provider: pick the mode first.

## Methods

### asNative()

#### Call Signature

> **asNative**(`configure?`): [`INativeFilesystemProviderBuilder`](INativeFilesystemProviderBuilder.md)

Uses the system's filesystem, through `node:fs`, or the storage `configure` chooses, e.g.
`(native) => native.withStorage(inMemory())`. `configure` can also declare files and
directories to start with, e.g. `(native) => native.withInitialEntriesFor("data", entries)`.

##### Parameters

###### configure?

(`native`) => [`INativeFilesystemOptions`](INativeFilesystemOptions.md)

##### Returns

[`INativeFilesystemProviderBuilder`](INativeFilesystemProviderBuilder.md)

##### Throws

If `configure` is not a function, or returns something other than the
options it was given.

#### Call Signature

> **asNative**(`configure`): [`INativeFilesystemProviderBuilder`](INativeFilesystemProviderBuilder.md)\<[`BrowserEntryInfo`](../type-aliases/BrowserEntryInfo.md)\>

Keeps the files in the browser: `(native) => native.withStorage(browserStorage())`.

##### Parameters

###### configure

(`native`) => [`IBrowserFilesystemOptions`](IBrowserFilesystemOptions.md)

##### Returns

[`INativeFilesystemProviderBuilder`](INativeFilesystemProviderBuilder.md)\<[`BrowserEntryInfo`](../type-aliases/BrowserEntryInfo.md)\>

##### Throws

If `configure` is not a function, or returns something other than the
options it was given.
