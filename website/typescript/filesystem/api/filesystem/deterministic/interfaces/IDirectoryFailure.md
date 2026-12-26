[@solidora/filesystem](../../index.md) / [deterministic](../index.md) / IDirectoryFailure

# Interface: IDirectoryFailure

Fails an operation on the directory it is declared with, not on what the directory holds.

## Extends

- [`IFailureBase`](IFailureBase.md)

## Properties

### after?

> `readonly` `optional` **after?**: `number`

How many matching calls work before the first one that fails, e.g. for a disk that becomes full
after a few writes. Default: none.

#### Inherited from

[`IFailureBase`](IFailureBase.md).[`after`](IFailureBase.md#after)

***

### operation

> `readonly` **operation**: `"directory.create"` \| `"directory.list"` \| `"directory.streamList"` \| `EntryOperation`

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
