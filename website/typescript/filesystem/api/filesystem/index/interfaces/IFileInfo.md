[@solidora/filesystem](../../index.md) / [index](../index.md) / IFileInfo

# Interface: IFileInfo

What `getInfo` tells about a file.

## Extends

- [`IEntryInfoBase`](IEntryInfoBase.md)

## Properties

### kind

> `readonly` **kind**: `"file"`

The entry is a file.

***

### modifiedTimestamp

> `readonly` **modifiedTimestamp**: `number`

Last content change, in whole milliseconds since the Unix epoch.

#### Inherited from

[`IEntryInfoBase`](IEntryInfoBase.md).[`modifiedTimestamp`](IEntryInfoBase.md#modifiedtimestamp)

***

### permissions

> `readonly` **permissions**: [`IEntryPermissions`](IEntryPermissions.md)

Who may do what with the entry.

#### Inherited from

[`IEntryInfoBase`](IEntryInfoBase.md).[`permissions`](IEntryInfoBase.md#permissions)

***

### size

> `readonly` **size**: `number`

The size of its content, in bytes.
