[@solidora/filesystem](../../index.md) / [index](../index.md) / IDirectoryInfo

# Interface: IDirectoryInfo

What `getInfo` tells about a directory.

## Extends

- [`IEntryInfoBase`](IEntryInfoBase.md)

## Properties

### kind

> `readonly` **kind**: `"directory"`

The entry is a directory.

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
