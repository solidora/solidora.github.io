[@solidora/filesystem](../../index.md) / [deterministic](../index.md) / IFileFailure

# Interface: IFileFailure

Fails an operation on the file it is declared with, even once the file is removed.

## Extends

- [`IFailureBase`](IFailureBase.md)

## Properties

### operation

> `readonly` **operation**: `"file.read"` \| `"file.stream"` \| `"file.write"` \| `EntryOperation`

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
