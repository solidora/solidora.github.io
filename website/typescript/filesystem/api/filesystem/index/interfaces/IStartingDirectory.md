[@solidora/filesystem](../../index.md) / [index](../index.md) / IStartingDirectory

# Interface: IStartingDirectory

The directory `withInitialEntriesFor()` declares the entries of.

## Properties

### path

> `readonly` **path**: `string`

Absolute, or relative to the current directory.

***

### whenMissing?

> `readonly` `optional` **whenMissing?**: [`MissingDirectoryBehavior`](../type-aliases/MissingDirectoryBehavior.md)

What to do when the directory doesn't exist. Default `"createWithAncestors"`.
