[@solidora/filesystem](../../index.md) / [index](../index.md) / INativeInitialFile

# Interface: INativeInitialFile

A file to write to the disk.

## Extends

- [`IInitialFile`](IInitialFile.md)

## Properties

### content

> `readonly` **content**: `string` \| `Uint8Array`\<`ArrayBufferLike`\>

The content: text, written as UTF-8, or bytes.

#### Inherited from

[`IInitialFile`](IInitialFile.md).[`content`](IInitialFile.md#content)

***

### path

> `readonly` **path**: `string`

Relative to the directory it is declared in, e.g. `"hello.txt"`.

#### Inherited from

[`IInitialFile`](IInitialFile.md).[`path`](IInitialFile.md#path)

***

### whenExists?

> `readonly` `optional` **whenExists?**: [`ExistingFileBehavior`](../type-aliases/ExistingFileBehavior.md)

What to do when this file exists. Default: what `withExistingEntries()` says.
