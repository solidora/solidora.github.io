[@solidora/filesystem](../../index.md) / [index](../index.md) / IEntryInspector

# Interface: IEntryInspector

Describes entries.

## Extended by

- [`IEntryOperations`](IEntryOperations.md)

## Properties

### getInfo

> `readonly` **getInfo**: (`path`) => `Promise`\<[`EntryInfo`](../type-aliases/EntryInfo.md)\>

Describes a file or directory without reading its content.

#### Parameters

##### path

`string`

#### Returns

`Promise`\<[`EntryInfo`](../type-aliases/EntryInfo.md)\>

#### Throws

If there is nothing at `path`, or it can't be described.
