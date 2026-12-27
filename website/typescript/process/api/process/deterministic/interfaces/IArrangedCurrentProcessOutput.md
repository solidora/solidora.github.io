[@solidora/process](../../index.md) / [deterministic](../index.md) / IArrangedCurrentProcessOutput

# Interface: IArrangedCurrentProcessOutput

Where our own program prints, which a test can read back.

## Extends

- [`ICurrentProcessOutput`](../../index/interfaces/ICurrentProcessOutput.md)

## Properties

### read

> `readonly` **read**: \<`TFormat`\>(`options?`) => `Promise`\<[`ProcessFormats`](../../index/interfaces/ProcessFormats.md)\[`TFormat`\]\>

Everything printed so far, even after the end of the program.

#### Type Parameters

##### TFormat

`TFormat` *extends* keyof [`ProcessFormats`](../../index/interfaces/ProcessFormats.md) = `"text"`

#### Parameters

##### options?

[`IReadOptions`](../../index/interfaces/IReadOptions.md)\<`TFormat`\>

#### Returns

`Promise`\<[`ProcessFormats`](../../index/interfaces/ProcessFormats.md)\[`TFormat`\]\>

***

### streamWrite

> `readonly` **streamWrite**: () => [`IWritableStream`](../../index/interfaces/IWritableStream.md)

A stream that prints here, e.g. for the outputs of a started program:
`{ output: { stream: current.output.streamWrite() } }`. Disposing of it leaves the output open.

#### Returns

[`IWritableStream`](../../index/interfaces/IWritableStream.md)

#### Inherited from

[`ICurrentProcessOutput`](../../index/interfaces/ICurrentProcessOutput.md).[`streamWrite`](../../index/interfaces/ICurrentProcessOutput.md#streamwrite)

***

### write

> `readonly` **write**: (`content`) => `Promise`\<`void`\>

Prints `content`, and waits until it is written: to do before `exit()`.

#### Parameters

##### content

`string` \| `Uint8Array`\<`ArrayBufferLike`\>

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`ICurrentProcessOutput`](../../index/interfaces/ICurrentProcessOutput.md).[`write`](../../index/interfaces/ICurrentProcessOutput.md#write)
