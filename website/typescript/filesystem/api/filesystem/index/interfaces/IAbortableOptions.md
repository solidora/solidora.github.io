[@solidora/filesystem](../../index.md) / [index](../index.md) / IAbortableOptions

# Interface: IAbortableOptions

What the options of every operation that can be stopped before its end have in common.

## Extended by

- [`IDirectoryStreamListOptions`](IDirectoryStreamListOptions.md)
- [`IEntryCopyOptions`](IEntryCopyOptions.md)
- [`IEntryMoveOptions`](IEntryMoveOptions.md)
- [`IFileReadOptions`](IFileReadOptions.md)
- [`IFileStreamReadOptions`](IFileStreamReadOptions.md)
- [`IFileStreamWriteOptions`](IFileStreamWriteOptions.md)
- [`IFileWriteOptions`](IFileWriteOptions.md)

## Properties

### signal?

> `readonly` `optional` **signal?**: `AbortSignal`

Stops the operation once aborted: it then throws the signal's reason as is. A call the system
has already started, such as the copy of one file, ends first.
