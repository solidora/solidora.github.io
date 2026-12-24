[@solidora/filesystem](../../index.md) / [deterministic](../index.md) / IArrangedInitialDirectory

# Interface: IArrangedInitialDirectory

A directory the filesystem holds at first.

## Extends

- [`IInitialDirectory`](../../index/interfaces/IInitialDirectory.md)

## Properties

### failures?

> `readonly` `optional` **failures?**: readonly [`IDirectoryFailure`](IDirectoryFailure.md)[]

The operations that fail on this directory.

***

### path

> `readonly` **path**: `string`

Relative to the directory it is declared in, e.g. `"pictures"`.

#### Inherited from

[`IInitialDirectory`](../../index/interfaces/IInitialDirectory.md).[`path`](../../index/interfaces/IInitialDirectory.md#path)

***

### permissions?

> `readonly` `optional` **permissions?**: [`IEntryPermissions`](../../index/interfaces/IEntryPermissions.md)

Only what `getInfo` tells: use `failures` to refuse an operation. Default `0o755`'s.
