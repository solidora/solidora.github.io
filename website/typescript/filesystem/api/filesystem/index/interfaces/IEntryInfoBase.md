[@solidora/filesystem](../../index.md) / [index](../index.md) / IEntryInfoBase

# Interface: IEntryInfoBase

What `getInfo` tells about every kind of entry.

## Extended by

- [`IDirectoryInfo`](IDirectoryInfo.md)
- [`IFileInfo`](IFileInfo.md)
- [`IOtherInfo`](IOtherInfo.md)

## Properties

### modifiedTimestamp

> `readonly` **modifiedTimestamp**: `number`

Last content change, in whole milliseconds since the Unix epoch.

***

### permissions

> `readonly` **permissions**: [`IEntryPermissions`](IEntryPermissions.md)

Who may do what with the entry.
