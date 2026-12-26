[@solidora/filesystem](../../index.md) / [index](../index.md) / IOpenWritableFile

# Interface: IOpenWritableFile

A file kept open to be written to, as many times as needed.

## Extends

- [`IAsyncDisposable`](IAsyncDisposable.md)

## Properties

### \[asyncDispose\]

> `readonly` **\[asyncDispose\]**: () => `Promise`\<`void`\>

The same as `dispose`, for `await using`.

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`IAsyncDisposable`](IAsyncDisposable.md).[`[asyncDispose]`](IAsyncDisposable.md#asyncdispose)

***

### dispose

> `readonly` **dispose**: () => `Promise`\<`void`\>

Closes what it keeps open, once what was asked before is done. Disposing of it again changes
nothing, and using it afterwards throws a `FilesystemError`.

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`IAsyncDisposable`](IAsyncDisposable.md).[`dispose`](IAsyncDisposable.md#dispose)

***

### write

> `readonly` **write**: (`content`) => `Promise`\<`void`\>

Writes after what is already written. Calls not awaited are written in the order they were
made. If `content` stops with an error, that error is thrown as is, and the pieces already
written stay.

#### Parameters

##### content

[`FileContent`](../type-aliases/FileContent.md)

#### Returns

`Promise`\<`void`\>

#### Throws

If the file can't be opened or written, or is disposed of.
