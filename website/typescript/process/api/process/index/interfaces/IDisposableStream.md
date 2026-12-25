[@solidora/process](../../index.md) / [index](../index.md) / IDisposableStream

# Interface: IDisposableStream\<T\>

Pieces to loop over, such as what a program prints.

## Extends

- `AsyncIterable`\<`T`\>
- [`IAsyncDisposable`](IAsyncDisposable.md)

## Type Parameters

### T

`T`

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

## Methods

### \[asyncIterator\]()

> **\[asyncIterator\]**(): `AsyncIterator`\<`T`, `any`, `any`\>

#### Returns

`AsyncIterator`\<`T`, `any`, `any`\>

#### Inherited from

`AsyncIterable.[asyncIterator]`
