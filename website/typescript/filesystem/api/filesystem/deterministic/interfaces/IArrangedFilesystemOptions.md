[@solidora/filesystem](../../index.md) / [deterministic](../index.md) / IArrangedFilesystemOptions

# Interface: IArrangedFilesystemOptions

`asArranged()`'s options: what the filesystem holds at first, and how it behaves.

## Methods

### withClock()

> **withClock**(`clock`): `IArrangedFilesystemOptions`

Dates the changes, read once for each. Without a clock, every date is 0. The last call wins.

#### Parameters

##### clock

[`ITimestampClock`](ITimestampClock.md)

#### Returns

`IArrangedFilesystemOptions`

#### Throws

If `clock` has no `timestampNow()`.

***

### withCurrentDirectory()

> **withCurrentDirectory**(`path`): `IArrangedFilesystemOptions`

Where relative paths start: an absolute path, `"/"` by default, never the process's own
directory. It exists at first, with its ancestors. The last call wins.

#### Parameters

##### path

`string`

#### Returns

`IArrangedFilesystemOptions`

#### Throws

If `path` doesn't start with "/".

***

### withFailure()

> **withFailure**(`failure`): `IArrangedFilesystemOptions`

Makes an operation fail, on one path, which may not exist yet, or everywhere. A failure
declared for the path itself comes before one for everywhere.

#### Parameters

##### failure

[`FilesystemFailure`](../type-aliases/FilesystemFailure.md)

#### Returns

`IArrangedFilesystemOptions`

#### Throws

If `failure` is invalid.

***

### withInitialEntriesFor()

> **withInitialEntriesFor**(`directory`, `configure`): `IArrangedFilesystemOptions`

Declares what `directory` holds at first, e.g. `withInitialEntriesFor("/home/ana",
(entries) => entries.withFile({ path: "hello.txt", content: "hello" }))`. A string is short for
`{ path }`. Calls add up. Without any, only the current directory and its ancestors exist.

#### Parameters

##### directory

`string` \| [`IStartingDirectory`](../../index/interfaces/IStartingDirectory.md)

##### configure

(`entries`) => [`IInitialEntries`](../../index/interfaces/IInitialEntries.md)\<[`IArrangedInitialFile`](IArrangedInitialFile.md), [`IArrangedInitialDirectory`](IArrangedInitialDirectory.md)\>

#### Returns

`IArrangedFilesystemOptions`

#### Throws

If `directory` is invalid, or `configure` is not a function returning the
entries it was given.
