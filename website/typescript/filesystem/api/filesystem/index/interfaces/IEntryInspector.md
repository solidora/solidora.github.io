[@solidora/filesystem](../../index.md) / [index](../index.md) / IEntryInspector

# Interface: IEntryInspector\<TInfo\>

Describes entries, as `TInfo`: it depends on where they are kept.

## Extended by

- [`IEntryOperations`](IEntryOperations.md)

## Type Parameters

### TInfo

`TInfo` = [`EntryInfo`](../type-aliases/EntryInfo.md)

## Properties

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
