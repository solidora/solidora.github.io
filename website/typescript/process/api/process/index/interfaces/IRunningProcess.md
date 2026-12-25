[@solidora/process](../../index.md) / [index](../index.md) / IRunningProcess

# Interface: IRunningProcess

A program that was started, and may still be running.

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

Terminates the program if it is still running, and waits for its end: sends `"SIGTERM"`, then
`"SIGKILL"` if it is still running 5 seconds later. It never throws: `waitForExit` does.

#### Returns

`Promise`\<`void`\>

#### Overrides

[`IAsyncDisposable`](IAsyncDisposable.md).[`dispose`](IAsyncDisposable.md#dispose)

***

### sendSignal

> `readonly` **sendSignal**: (`signal`) => `void`

Sends a signal to the program. Does nothing once it has ended. Windows has no signals: there,
`"SIGTERM"`, `"SIGKILL"` and `"SIGINT"` end the program by force, and the others throw.

#### Parameters

##### signal

[`ProcessSignal`](../type-aliases/ProcessSignal.md)

#### Returns

`void`

***

### waitForExit

> `readonly` **waitForExit**: () => `Promise`\<[`IProcessExit`](IProcessExit.md)\>

Waits for the program to end by itself, and for what it printed to be in the paths and streams
of the options. It doesn't wait for `output` and `errorOutput` to be read. Every call gives the
same answer. Any exit code is a result, not an error.

#### Returns

`Promise`\<[`IProcessExit`](IProcessExit.md)\>

#### Throws

If the program can't be started.
