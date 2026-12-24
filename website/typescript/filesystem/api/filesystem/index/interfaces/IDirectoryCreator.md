[@solidora/filesystem](../../index.md) / [index](../index.md) / IDirectoryCreator

# Interface: IDirectoryCreator

Creates directories.

## Extended by

- [`IDirectoryOperations`](IDirectoryOperations.md)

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
