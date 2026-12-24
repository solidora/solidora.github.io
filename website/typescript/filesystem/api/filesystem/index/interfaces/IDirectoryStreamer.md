[@solidora/filesystem](../../index.md) / [index](../index.md) / IDirectoryStreamer

# Interface: IDirectoryStreamer

Lists directories piece by piece.

## Extended by

- [`IDirectoryOperations`](IDirectoryOperations.md)

## Properties

### stream

> `readonly` **stream**: (`path`, `options?`) => `AsyncIterable`\<[`IDirectoryItem`](IDirectoryItem.md)\>

The same items as `list`, one at a time, for directories too large for memory:
`for await (const item of directory.stream(path))`. In no promised order, as sorting needs
them all. The loop throws a `FilesystemError` if the directory can't be listed.

#### Parameters

##### path

`string`

##### options?

[`IDirectoryStreamOptions`](IDirectoryStreamOptions.md)

#### Returns

`AsyncIterable`\<[`IDirectoryItem`](IDirectoryItem.md)\>
