[@solidora/filesystem](../../index.md) / [index](../index.md) / IEntryRemover

# Interface: IEntryRemover

Removes entries.

## Extended by

- [`IEntryOperations`](IEntryOperations.md)

## Properties

### remove

> `readonly` **remove**: (`path`, `options?`) => `Promise`\<`void`\>

Removes a file or an empty directory; a whole directory with `withDescendants`. A symbolic
link is removed itself, not what it leads to.

#### Parameters

##### path

`string`

##### options?

[`IEntryRemoveOptions`](IEntryRemoveOptions.md)

#### Returns

`Promise`\<`void`\>

#### Throws

If it can't be removed.
