[@solidora/filesystem](../../index.md) / [index](../index.md) / IAsyncDisposable

# Interface: IAsyncDisposable

Something that may keep a file or directory open, until it is disposed of.

## Extended by

- [`IDisposableStream`](IDisposableStream.md)
- [`IOpenWritableFile`](IOpenWritableFile.md)

## Properties

### \[asyncDispose\]

> `readonly` **\[asyncDispose\]**: () => `Promise`\<`void`\>

The same as `dispose`, for `await using`.

#### Returns

`Promise`\<`void`\>

***

### dispose

> `readonly` **dispose**: () => `Promise`\<`void`\>

Closes what it keeps open, once what was asked before is done. Disposing of it again changes
nothing, and using it afterwards throws a `FilesystemError`.

#### Returns

`Promise`\<`void`\>
