[@solidora/filesystem](../../index.md) / [index](../index.md) / IOtherInfo

# Interface: IOtherInfo

What `getInfo` tells about an entry that is neither a file nor a directory.

## Extends

- [`IEntryInfoBase`](IEntryInfoBase.md)

## Properties

### kind

> `readonly` **kind**: `"other"`

The entry is something else: a socket, a device, …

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
