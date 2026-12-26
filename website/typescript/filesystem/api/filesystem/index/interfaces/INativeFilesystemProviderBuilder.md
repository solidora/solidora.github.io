[@solidora/filesystem](../../index.md) / [index](../index.md) / INativeFilesystemProviderBuilder

# Interface: INativeFilesystemProviderBuilder\<TInfo\>

Builds a native filesystem provider, whose `entry.getInfo` returns `TInfo`.

## Type Parameters

### TInfo

`TInfo` = [`EntryInfo`](../type-aliases/EntryInfo.md)

## Methods

### create()

> **create**(): [`IFilesystemProvider`](IFilesystemProvider.md)\<`TInfo`\>

Builds the filesystem provider, after writing the initial entries to its storage, if any. If
writing one fails, those already written stay.

#### Returns

[`IFilesystemProvider`](IFilesystemProvider.md)\<`TInfo`\>

#### Throws

If the initial entries can't be written.

#### Throws

If initial entries contradict each other, e.g. a path is declared twice,
or the runtime doesn't have the storage: browsers have no `node:fs` for the disk, and only they
have a `browserStorage()`.
