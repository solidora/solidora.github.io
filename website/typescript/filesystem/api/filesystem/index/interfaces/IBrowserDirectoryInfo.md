[@solidora/filesystem](../../index.md) / [index](../index.md) / IBrowserDirectoryInfo

# Interface: IBrowserDirectoryInfo

What `getInfo` tells about a directory kept with `browserStorage()`.

## Properties

### kind

> `readonly` **kind**: `"directory"`

The entry is a directory.

***

### modifiedTimestamp

> `readonly` **modifiedTimestamp**: `undefined`

Browsers don't date directories.

***

### permissions

> `readonly` **permissions**: `undefined`

Browsers have no permissions.
