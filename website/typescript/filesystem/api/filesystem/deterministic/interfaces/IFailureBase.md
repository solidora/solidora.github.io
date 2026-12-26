[@solidora/filesystem](../../index.md) / [deterministic](../index.md) / IFailureBase

# Interface: IFailureBase

What every declared failure says.

## Extended by

- [`IDirectoryFailure`](IDirectoryFailure.md)
- [`IFileFailure`](IFileFailure.md)
- [`IPathFailure`](IPathFailure.md)
- [`ITwoPathFailure`](ITwoPathFailure.md)

## Properties

### after?

> `readonly` `optional` **after?**: `number`

How many matching calls work before the first one that fails, e.g. for a disk that becomes full
after a few writes. Default: none.

***

### reason

> `readonly` **reason**: [`FilesystemErrorReason`](../../index/type-aliases/FilesystemErrorReason.md)

The reason of the `FilesystemError` the operation throws.

***

### times?

> `readonly` `optional` **times?**: `number`

How many matching calls fail before the operation works again. Default: every call.
