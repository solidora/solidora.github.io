[@solidora/filesystem](../../index.md) / [index](../index.md) / INativeFilesystemStorageOptions

# Interface: INativeFilesystemStorageOptions

What `asNative()`'s function receives: its options, with the storage to choose first.

## Extends

- [`INativeFilesystemOptions`](INativeFilesystemOptions.md)

## Methods

### withExistingEntries()

> **withExistingEntries**(`behavior`): [`INativeFilesystemOptions`](INativeFilesystemOptions.md)

What to do with initial entries that already exist and have no `whenExists` of their own: one behavior for files and directories, or one for each. Default `"throw"`, before
anything is written. A file in place of a directory, or the reverse, always throws. The last
call wins.

#### Parameters

##### behavior

[`IExistingEntriesBehavior`](IExistingEntriesBehavior.md) \| [`ExistingDirectoryBehavior`](../type-aliases/ExistingDirectoryBehavior.md)

#### Returns

[`INativeFilesystemOptions`](INativeFilesystemOptions.md)

#### Throws

If `behavior` is invalid.

#### Inherited from

[`INativeFilesystemOptions`](INativeFilesystemOptions.md).[`withExistingEntries`](INativeFilesystemOptions.md#withexistingentries)

***

### withInitialEntriesFor()

> **withInitialEntriesFor**(`directory`, `configure`): [`INativeFilesystemOptions`](INativeFilesystemOptions.md)

Declares entries of `directory` for `create()` to write, e.g.
`withInitialEntriesFor("data", (entries) => entries.withDirectory({ path: "logs" }))`. A string
is short for `{ path }`; the directory itself may exist already. Calls add up.

#### Parameters

##### directory

`string` \| [`IStartingDirectory`](IStartingDirectory.md)

##### configure

(`entries`) => [`IInitialEntries`](IInitialEntries.md)\<[`INativeInitialFile`](INativeInitialFile.md), [`INativeInitialDirectory`](INativeInitialDirectory.md)\>

#### Returns

[`INativeFilesystemOptions`](INativeFilesystemOptions.md)

#### Throws

If `directory` is invalid, or `configure` is not a function returning the
entries it was given.

#### Inherited from

[`INativeFilesystemOptions`](INativeFilesystemOptions.md).[`withInitialEntriesFor`](INativeFilesystemOptions.md#withinitialentriesfor)

***

### withStorage()

#### Call Signature

> **withStorage**(`storage`): [`INativeFilesystemOptions`](INativeFilesystemOptions.md)

Where to keep the files: `inMemory()`, or `browserStorage()`. Default: the disk, through `node:fs`.

##### Parameters

###### storage

[`IMemoryStorage`](IMemoryStorage.md)

##### Returns

[`INativeFilesystemOptions`](INativeFilesystemOptions.md)

##### Throws

If `storage` is not one of this package's storages.

#### Call Signature

> **withStorage**(`storage`): [`IBrowserFilesystemOptions`](IBrowserFilesystemOptions.md)

Keeps the files in the browser, which takes no initial entries: `create()` doesn't wait, as
writing them there would need.

##### Parameters

###### storage

[`IBrowserStorage`](IBrowserStorage.md)

##### Returns

[`IBrowserFilesystemOptions`](IBrowserFilesystemOptions.md)

##### Throws

If `storage` is not one of this package's storages.
