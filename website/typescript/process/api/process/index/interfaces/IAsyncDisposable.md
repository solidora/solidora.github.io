[@solidora/process](../../index.md) / [index](../index.md) / IAsyncDisposable

# Interface: IAsyncDisposable

Something that may keep a program running or a file open, until it is disposed of.

## Extended by

- [`IDisposableStream`](IDisposableStream.md)
- [`IRunningProcess`](IRunningProcess.md)
- [`IWritableStream`](IWritableStream.md)

## Properties

### \[asyncDispose\]

> `readonly` **\[asyncDispose\]**: () => `Promise`\<`void`\>

The same as `dispose`, for `await using`.

#### Returns

`Promise`\<`void`\>

***

### dispose

> `readonly` **dispose**: () => `Promise`\<`void`\>

Ends what it keeps going, and waits for that end. Disposing of it again changes nothing.

#### Returns

`Promise`\<`void`\>
