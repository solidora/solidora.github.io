[@solidora/process](../../index.md) / [deterministic](../index.md) / IProcessFilesystem

# Interface: IProcessFilesystem

What a `path` needs in tests, such as an arranged provider of `@solidora/filesystem`.

## Properties

### file

> `readonly` **file**: `object`

The operations on files.

#### streamRead

> `readonly` **streamRead**: (`path`, `options`) => [`IDisposableStream`](../../index/interfaces/IDisposableStream.md)\<`Uint8Array`\<`ArrayBufferLike`\>\>

Reads a file piece by piece.

##### Parameters

###### path

`string`

###### options

###### as

`"bytes"`

##### Returns

[`IDisposableStream`](../../index/interfaces/IDisposableStream.md)\<`Uint8Array`\<`ArrayBufferLike`\>\>

#### streamWrite

> `readonly` **streamWrite**: (`path`, `options`) => [`IWritableStream`](../../index/interfaces/IWritableStream.md)

Writes a file piece by piece.

##### Parameters

###### path

`string`

###### options

###### whenExists

`"append"` \| `"replace"` \| `"throw"`

##### Returns

[`IWritableStream`](../../index/interfaces/IWritableStream.md)
