[@solidora/filesystem](../../index.md) / [index](../index.md) / IFilesystemProvider

# Interface: IFilesystemProvider\<TInfo\>

A filesystem provider. Paths are absolute, or relative to the current directory; symbolic links
are followed. `TInfo` is what `entry.getInfo` returns.

## Type Parameters

### TInfo

`TInfo` = [`EntryInfo`](../type-aliases/EntryInfo.md)

## Properties

### directory

> `readonly` **directory**: [`IDirectoryOperations`](IDirectoryOperations.md)

Creates and lists directories.

***

### entry

> `readonly` **entry**: [`IEntryOperations`](IEntryOperations.md)\<`TInfo`\>

Describes, moves, copies and removes files and directories alike.

***

### file

> `readonly` **file**: [`IFileOperations`](IFileOperations.md)

Reads and writes files.
