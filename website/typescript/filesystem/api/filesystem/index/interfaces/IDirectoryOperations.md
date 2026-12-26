[@solidora/filesystem](../../index.md) / [index](../index.md) / IDirectoryOperations

# Interface: IDirectoryOperations

Every operation that only makes sense on a directory.

## Extends

- [`IDirectoryCreator`](IDirectoryCreator.md)
- [`IDirectoryLister`](IDirectoryLister.md)
- [`IDirectoryStreamLister`](IDirectoryStreamLister.md)

## Properties

### create

> `readonly` **create**: (`path`, `options?`) => `Promise`\<`void`\>

Creates a directory.

#### Parameters

##### path

`string`

##### options?

[`IDirectoryCreateOptions`](IDirectoryCreateOptions.md)

#### Returns

`Promise`\<`void`\>

#### Throws

If it can't be created.

#### Inherited from

[`IDirectoryCreator`](IDirectoryCreator.md).[`create`](IDirectoryCreator.md#create)

***

### list

> `readonly` **list**: (`path`) => `Promise`\<readonly [`IDirectoryItem`](IDirectoryItem.md)[]\>

Lists the direct content of a directory, sorted by name.

#### Parameters

##### path

`string`

#### Returns

`Promise`\<readonly [`IDirectoryItem`](IDirectoryItem.md)[]\>

#### Throws

If the directory can't be listed.

#### Inherited from

[`IDirectoryLister`](IDirectoryLister.md).[`list`](IDirectoryLister.md#list)

***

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

#### Inherited from

[`IDirectoryStreamLister`](IDirectoryStreamLister.md).[`streamList`](IDirectoryStreamLister.md#streamlist)
