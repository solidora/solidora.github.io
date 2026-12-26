[@solidora/filesystem](../../index.md) / [index](../index.md) / IDirectoryStreamLister

# Interface: IDirectoryStreamLister

Lists directories piece by piece.

## Extended by

- [`IDirectoryOperations`](IDirectoryOperations.md)

## Properties

### streamList

> `readonly` **streamList**: (`path`, `options?`) => [`IDisposableStream`](IDisposableStream.md)\<[`IDirectoryItem`](IDirectoryItem.md)\>

The same items as `list`, one at a time, for directories too large for memory:
`for await (const item of directory.streamList(path))`. In no promised order, as sorting needs
them all. The directory is opened when the loop starts and closed when it ends, even early; the
loop throws a `FilesystemError` if the directory can't be listed.

#### Parameters

##### path

`string`

##### options?

[`IDirectoryStreamListOptions`](IDirectoryStreamListOptions.md)

#### Returns

[`IDisposableStream`](IDisposableStream.md)\<[`IDirectoryItem`](IDirectoryItem.md)\>
