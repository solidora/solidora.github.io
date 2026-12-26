[@solidora/filesystem](../../index.md) / [index](../index.md) / IFileStreamWriter

# Interface: IFileStreamWriter

Writes files piece by piece.

## Extended by

- [`IFileOperations`](IFileOperations.md)

## Properties

### streamWrite

> `readonly` **streamWrite**: (`path`, `options?`) => [`IOpenWritableFile`](IOpenWritableFile.md)

Keeps a file open to write to it: `await using log = file.streamWrite(path)`. The file is
opened, and created if needed, by the first `write`, or by `dispose` if nothing was written.

#### Parameters

##### path

`string`

##### options?

[`IFileStreamWriteOptions`](IFileStreamWriteOptions.md)

#### Returns

[`IOpenWritableFile`](IOpenWritableFile.md)
