[@solidora/filesystem](../../index.md) / [index](../index.md) / IDirectoryLister

# Interface: IDirectoryLister

Lists directories.

## Extended by

- [`IDirectoryOperations`](IDirectoryOperations.md)

## Properties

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
