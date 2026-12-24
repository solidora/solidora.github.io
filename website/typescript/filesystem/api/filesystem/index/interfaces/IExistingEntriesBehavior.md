[@solidora/filesystem](../../index.md) / [index](../index.md) / IExistingEntriesBehavior

# Interface: IExistingEntriesBehavior

What to do with each kind of initial entry that is already on the disk.

## Properties

### directory?

> `readonly` `optional` **directory?**: [`ExistingDirectoryBehavior`](../type-aliases/ExistingDirectoryBehavior.md)

For directories. Default `"throw"`.

***

### file?

> `readonly` `optional` **file?**: [`ExistingFileBehavior`](../type-aliases/ExistingFileBehavior.md)

For files. Default `"throw"`.
