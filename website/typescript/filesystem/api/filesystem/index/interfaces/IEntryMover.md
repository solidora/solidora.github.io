[@solidora/filesystem](../../index.md) / [index](../index.md) / IEntryMover

# Interface: IEntryMover

Moves entries.

## Extended by

- [`IEntryOperations`](IEntryOperations.md)

## Properties

### move

> `readonly` **move**: (`from`, `to`, `options?`) => `Promise`\<`void`\>

Moves or renames a file or directory, in one step with the system's own rename. Where the
system can't, such as to another disk, copies it, then removes the original once the copy is
complete.

#### Parameters

##### from

`string`

##### to

`string`

##### options?

[`IEntryMoveOptions`](IEntryMoveOptions.md)

#### Returns

`Promise`\<`void`\>

#### Throws

If it can't be moved.
