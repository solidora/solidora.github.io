[@solidora/filesystem](../../index.md) / [index](../index.md) / IEntryOperations

# Interface: IEntryOperations\<TInfo\>

Every operation that works the same on a file and on a directory.

## Extends

- [`IEntryInspector`](IEntryInspector.md)\<`TInfo`\>
- [`IEntryMover`](IEntryMover.md)
- [`IEntryCopier`](IEntryCopier.md)
- [`IEntryRemover`](IEntryRemover.md)

## Type Parameters

### TInfo

`TInfo` = [`EntryInfo`](../type-aliases/EntryInfo.md)

## Properties

### copy

> `readonly` **copy**: (`from`, `to`, `options?`) => `Promise`\<`void`\>

Copies a file, or a directory with `withDescendants`: content and permissions, with the
system's own copy, or piece by piece where the system doesn't support it.

#### Parameters

##### from

`string`

##### to

`string`

##### options?

[`IEntryCopyOptions`](IEntryCopyOptions.md)

#### Returns

`Promise`\<`void`\>

#### Throws

If it can't be copied.

#### Inherited from

[`IEntryCopier`](IEntryCopier.md).[`copy`](IEntryCopier.md#copy)

***

### getInfo

> `readonly` **getInfo**: (`path`) => `Promise`\<`TInfo`\>

Describes a file or directory without reading its content.

#### Parameters

##### path

`string`

#### Returns

`Promise`\<`TInfo`\>

#### Throws

If there is nothing at `path`, or it can't be described.

#### Inherited from

[`IEntryInspector`](IEntryInspector.md).[`getInfo`](IEntryInspector.md#getinfo)

***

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

#### Inherited from

[`IEntryMover`](IEntryMover.md).[`move`](IEntryMover.md#move)

***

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

#### Inherited from

[`IEntryRemover`](IEntryRemover.md).[`remove`](IEntryRemover.md#remove)
