[@solidora/filesystem](../../index.md) / [index](../index.md) / IFileWriter

# Interface: IFileWriter

Writes files.

## Extended by

- [`IFileOperations`](IFileOperations.md)

## Properties

### write

> `readonly` **write**: (`path`, `content`, `options?`) => `Promise`\<`void`\>

Writes text as UTF-8, or bytes as they are, creating the file if needed. An existing file is
appended to unless `whenExists` says otherwise. If `content` stops with an error, that error
is thrown as is, and the pieces already written stay.

#### Parameters

##### path

`string`

##### content

[`FileContent`](../type-aliases/FileContent.md)

##### options?

[`IFileWriteOptions`](IFileWriteOptions.md)

#### Returns

`Promise`\<`void`\>

#### Throws

If the file can't be written, e.g. its directory doesn't exist.
