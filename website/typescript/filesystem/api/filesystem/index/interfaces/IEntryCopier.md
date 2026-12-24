[@solidora/filesystem](../../index.md) / [index](../index.md) / IEntryCopier

# Interface: IEntryCopier

Copies entries.

## Extended by

- [`IEntryOperations`](IEntryOperations.md)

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
