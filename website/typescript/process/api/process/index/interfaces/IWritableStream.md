[@solidora/process](../../index.md) / [index](../index.md) / IWritableStream

# Interface: IWritableStream

Something to write pieces to, such as a file kept open.

## Extends

- [`IAsyncDisposable`](IAsyncDisposable.md)

## Properties

### \[asyncDispose\]

> `readonly` **\[asyncDispose\]**: () => `Promise`\<`void`\>

The same as `dispose`, for `await using`.

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`IAsyncDisposable`](IAsyncDisposable.md).[`[asyncDispose]`](IAsyncDisposable.md#asyncdispose)

***

### dispose

> `readonly` **dispose**: () => `Promise`\<`void`\>

Ends what it keeps going, and waits for that end. Disposing of it again changes nothing.

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`IAsyncDisposable`](IAsyncDisposable.md).[`dispose`](IAsyncDisposable.md#dispose)

***

### write

> `readonly` **write**: (`content`) => `Promise`\<`void`\>

Writes after what is already written.

#### Parameters

##### content

`string` \| `Uint8Array`\<`ArrayBufferLike`\>

#### Returns

`Promise`\<`void`\>
