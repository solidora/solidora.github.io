[@solidora/filesystem](../../index.md) / [index](../index.md) / IDisposableStream

# Interface: IDisposableStream\<T\>

Pieces to loop over, each loop starting from the beginning. A `for await` loop closes what it
opened by itself, even when left early: only pieces taken by hand, with the stream's iterator,
need `dispose` or `await using`.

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

Closes what it keeps open, once what was asked before is done. Disposing of it again changes
nothing, and using it afterwards throws a `FilesystemError`.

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
