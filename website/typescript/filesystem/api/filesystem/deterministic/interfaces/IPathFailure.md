[@solidora/filesystem](../../index.md) / [deterministic](../index.md) / IPathFailure

# Interface: IPathFailure

Fails an operation that takes one path.

## Extends

- [`IFailureBase`](IFailureBase.md)

## Properties

### operation

> `readonly` **operation**: `"file.read"` \| `"file.stream"` \| `"file.write"` \| `"directory.stream"` \| `"directory.create"` \| `"directory.list"` \| `"entry.getInfo"` \| `"entry.remove"`

The operation that fails.

***

### path?

> `readonly` `optional` **path?**: `string`

Where it fails. Default: everywhere.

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
