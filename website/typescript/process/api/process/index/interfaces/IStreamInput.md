[@solidora/process](../../index.md) / [index](../index.md) / IStreamInput

# Interface: IStreamInput

An input sent piece by piece.

## Properties

### stream

> `readonly` **stream**: `AsyncIterable`\<[`ProcessContent`](../type-aliases/ProcessContent.md), `any`, `any`\> \| [`IDisposableStream`](IDisposableStream.md)\<[`ProcessContent`](../type-aliases/ProcessContent.md)\>

The pieces, e.g. what `file.streamRead` of `@solidora/filesystem` returns. Disposed of at the
end of the program, even if it didn't read them all.
