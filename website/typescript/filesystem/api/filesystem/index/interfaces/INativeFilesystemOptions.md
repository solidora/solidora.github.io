[@solidora/filesystem](../../index.md) / [index](../index.md) / INativeFilesystemOptions

# Interface: INativeFilesystemOptions

`asNative()`'s options.

## Extended by

- [`INativeFilesystemStorageOptions`](INativeFilesystemStorageOptions.md)

## Methods

### withExistingEntries()

> **withExistingEntries**(`behavior`): `INativeFilesystemOptions`

What to do with initial entries that already exist and have no `whenExists` of their own: one behavior for files and directories, or one for each. Default `"throw"`, before
anything is written. A file in place of a directory, or the reverse, always throws. The last
call wins.

#### Parameters

##### behavior

[`IExistingEntriesBehavior`](IExistingEntriesBehavior.md) \| [`ExistingDirectoryBehavior`](../type-aliases/ExistingDirectoryBehavior.md)

#### Returns

`INativeFilesystemOptions`

#### Throws

If `behavior` is invalid.

***

### withInitialEntriesFor()

> **withInitialEntriesFor**(`directory`, `configure`): `INativeFilesystemOptions`

Declares entries of `directory` for `create()` to write, e.g.
`withInitialEntriesFor("data", (entries) => entries.withDirectory({ path: "logs" }))`. A string
is short for `{ path }`; the directory itself may exist already. Calls add up.

#### Parameters

##### directory

`string` \| [`IStartingDirectory`](IStartingDirectory.md)

##### configure

(`entries`) => [`IInitialEntries`](IInitialEntries.md)\<[`INativeInitialFile`](INativeInitialFile.md), [`INativeInitialDirectory`](INativeInitialDirectory.md)\>

#### Returns

`INativeFilesystemOptions`

#### Throws

If `directory` is invalid, or `configure` is not a function returning the
entries it was given.
