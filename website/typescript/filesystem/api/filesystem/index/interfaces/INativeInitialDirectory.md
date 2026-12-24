[@solidora/filesystem](../../index.md) / [index](../index.md) / INativeInitialDirectory

# Interface: INativeInitialDirectory

A directory to create on the disk.

## Extends

- [`IInitialDirectory`](IInitialDirectory.md)

## Properties

### path

> `readonly` **path**: `string`

Relative to the directory it is declared in, e.g. `"pictures"`.

#### Inherited from

[`IInitialDirectory`](IInitialDirectory.md).[`path`](IInitialDirectory.md#path)

***

### whenExists?

> `readonly` `optional` **whenExists?**: [`ExistingDirectoryBehavior`](../type-aliases/ExistingDirectoryBehavior.md)

What to do when this directory exists. Default: what `withExistingEntries()` says.
