[@solidora/filesystem](../../index.md) / [index](../index.md) / IDirectoryOperations

# Interface: IDirectoryOperations

Every operation that only makes sense on a directory.

## Extends

- [`IDirectoryCreator`](IDirectoryCreator.md)
- [`IDirectoryLister`](IDirectoryLister.md)
- [`IDirectoryStreamer`](IDirectoryStreamer.md)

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

#### Inherited from

[`IDirectoryStreamer`](IDirectoryStreamer.md).[`stream`](IDirectoryStreamer.md#stream)
