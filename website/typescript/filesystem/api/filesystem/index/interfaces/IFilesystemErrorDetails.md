[@solidora/filesystem](../../index.md) / [index](../index.md) / IFilesystemErrorDetails

# Interface: IFilesystemErrorDetails

What a `FilesystemError` tells about the failed operation.

## Properties

### cause?

> `readonly` `optional` **cause?**: `unknown`

The system's own error.

***

### detail?

> `readonly` `optional` **detail?**: `string`

What the reason alone doesn't tell.

***

### operation

> `readonly` **operation**: [`FilesystemOperation`](../type-aliases/FilesystemOperation.md)

The operation that failed.

***

### path

> `readonly` **path**: `string`

The path it was given; for `move` and `copy`, the source.

***

### reason

> `readonly` **reason**: [`FilesystemErrorReason`](../type-aliases/FilesystemErrorReason.md)

Why the operation failed.

***

### to?

> `readonly` `optional` **to?**: `string`

The destination of `move` and `copy`.
