[@solidora/process](../../index.md) / [index](../index.md) / ICurrentProcessOutput

# Interface: ICurrentProcessOutput

Where our program prints.

## Extended by

- [`IArrangedCurrentProcessOutput`](../../deterministic/interfaces/IArrangedCurrentProcessOutput.md)

## Properties

### streamWrite

> `readonly` **streamWrite**: () => [`IWritableStream`](IWritableStream.md)

A stream that prints here, e.g. for the outputs of a started program:
`{ output: { stream: current.output.streamWrite() } }`. Disposing of it leaves the output open.

#### Returns

[`IWritableStream`](IWritableStream.md)

***

### write

> `readonly` **write**: (`content`) => `Promise`\<`void`\>

Prints `content`, and waits until it is written: to do before `exit()`.

#### Parameters

##### content

`string` \| `Uint8Array`\<`ArrayBufferLike`\>

#### Returns

`Promise`\<`void`\>
