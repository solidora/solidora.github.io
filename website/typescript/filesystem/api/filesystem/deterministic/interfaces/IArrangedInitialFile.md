[@solidora/filesystem](../../index.md) / [deterministic](../index.md) / IArrangedInitialFile

# Interface: IArrangedInitialFile

A file the filesystem holds at first.

## Extends

- [`IInitialFile`](../../index/interfaces/IInitialFile.md)

## Properties

### content

> `readonly` **content**: `string` \| `Uint8Array`\<`ArrayBufferLike`\>

The content: text, written as UTF-8, or bytes.

#### Inherited from

[`IInitialFile`](../../index/interfaces/IInitialFile.md).[`content`](../../index/interfaces/IInitialFile.md#content)

***

### failures?

> `readonly` `optional` **failures?**: readonly [`IFileFailure`](IFileFailure.md)[]

The operations that fail on this file.

***

### modifiedTimestamp?

> `readonly` `optional` **modifiedTimestamp?**: `number`

Last content change, in milliseconds since the Unix epoch. Default: read from the clock.

***

### path

> `readonly` **path**: `string`

Relative to the directory it is declared in, e.g. `"hello.txt"`.

#### Inherited from

[`IInitialFile`](../../index/interfaces/IInitialFile.md).[`path`](../../index/interfaces/IInitialFile.md#path)

***

### permissions?

> `readonly` `optional` **permissions?**: [`IEntryPermissions`](../../index/interfaces/IEntryPermissions.md)

Only what `getInfo` tells: use `failures` to refuse an operation. Default `0o644`'s.
