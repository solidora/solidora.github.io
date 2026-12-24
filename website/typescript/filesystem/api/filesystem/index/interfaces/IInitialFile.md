[@solidora/filesystem](../../index.md) / [index](../index.md) / IInitialFile

# Interface: IInitialFile

A file `withInitialEntriesFor()` declares.

## Extended by

- [`INativeInitialFile`](INativeInitialFile.md)
- [`IArrangedInitialFile`](../../deterministic/interfaces/IArrangedInitialFile.md)

## Properties

### content

> `readonly` **content**: `string` \| `Uint8Array`\<`ArrayBufferLike`\>

The content: text, written as UTF-8, or bytes.

***

### path

> `readonly` **path**: `string`

Relative to the directory it is declared in, e.g. `"hello.txt"`.
