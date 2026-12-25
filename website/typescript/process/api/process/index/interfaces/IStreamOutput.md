[@solidora/process](../../index.md) / [index](../index.md) / IStreamOutput

# Interface: IStreamOutput

An output given piece by piece.

## Properties

### stream

> `readonly` **stream**: [`IWritableStream`](IWritableStream.md)

Receives the pieces as they come, e.g. what `file.streamWrite` of `@solidora/filesystem`
returns. Disposed of at the end of the program.
