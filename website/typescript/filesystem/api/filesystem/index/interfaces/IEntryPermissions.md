[@solidora/filesystem](../../index.md) / [index](../index.md) / IEntryPermissions

# Interface: IEntryPermissions

Who may do what with an entry. Windows only knows whether a file is read-only.

## Properties

### group

> `readonly` **group**: [`IAccessRights`](IAccessRights.md)

The group owning the entry.

***

### others

> `readonly` **others**: [`IAccessRights`](IAccessRights.md)

Everyone else.

***

### owner

> `readonly` **owner**: [`IAccessRights`](IAccessRights.md)

The user owning the entry.
