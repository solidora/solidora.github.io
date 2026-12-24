[@solidora/filesystem](../../index.md) / [deterministic](../index.md) / IFailureBase

# Interface: IFailureBase

What every declared failure says.

## Extended by

- [`IDirectoryFailure`](IDirectoryFailure.md)
- [`IFileFailure`](IFileFailure.md)
- [`IPathFailure`](IPathFailure.md)
- [`ITwoPathFailure`](ITwoPathFailure.md)

## Properties

### reason

> `readonly` **reason**: [`FilesystemErrorReason`](../../index/type-aliases/FilesystemErrorReason.md)

The reason of the `FilesystemError` the operation throws.

***

### times?

> `readonly` `optional` **times?**: `number`

How many matching calls fail before the operation works again. Default: every call.
