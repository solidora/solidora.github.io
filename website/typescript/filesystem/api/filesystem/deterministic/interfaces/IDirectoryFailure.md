[@solidora/filesystem](../../index.md) / [deterministic](../index.md) / IDirectoryFailure

# Interface: IDirectoryFailure

Fails an operation on the directory it is declared with, not on what the directory holds.

## Extends

- [`IFailureBase`](IFailureBase.md)

## Properties

### operation

> `readonly` **operation**: `"directory.stream"` \| `"directory.create"` \| `"directory.list"` \| `EntryOperation`

The operation that fails.

***

### reason

> `readonly` **reason**: [`FilesystemErrorReason`](../../index/type-aliases/FilesystemErrorReason.md)

The reason of the `FilesystemError` the operation throws.

#### Inherited from

[`IFailureBase`](IFailureBase.md).[`reason`](IFailureBase.md#reason)

***

### times?

> `readonly` `optional` **times?**: `number`

How many matching calls fail before the operation works again. Default: every call.

#### Inherited from

[`IFailureBase`](IFailureBase.md).[`times`](IFailureBase.md#times)
