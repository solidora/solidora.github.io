[@solidora/process](../../index.md) / [deterministic](../index.md) / IArrangedCurrentProcessProvider

# Interface: IArrangedCurrentProcessProvider

Our own program in a test, which can read what the code did. After its end, the code can do
nothing more with it: everything throws the `ProcessExitInterruption` again.

## Extends

- [`ICurrentProcessProvider`](../../index/interfaces/ICurrentProcessProvider.md)

## Properties

### args

> `readonly` **args**: readonly `string`[]

What the program was started with, after the runtime and the script.

#### Inherited from

[`ICurrentProcessProvider`](../../index/interfaces/ICurrentProcessProvider.md).[`args`](../../index/interfaces/ICurrentProcessProvider.md#args)

***

### errorOutput

> `readonly` **errorOutput**: [`IArrangedCurrentProcessOutput`](IArrangedCurrentProcessOutput.md)

Where it prints errors and warnings.

#### Overrides

[`ICurrentProcessProvider`](../../index/interfaces/ICurrentProcessProvider.md).[`errorOutput`](../../index/interfaces/ICurrentProcessProvider.md#erroroutput)

***

### exit

> `readonly` **exit**: (`exitCode?`) => `never`

Ends the program, with 0 by default. Doesn't wait for what is still being printed: await it
before.

Avoid calling it inside a `try`, a `catch` or a `finally`: choose the exit code there, and exit
after. In tests, it stops the code by throwing, which such a block could catch.

#### Parameters

##### exitCode?

`number`

#### Returns

`never`

#### Inherited from

[`ICurrentProcessProvider`](../../index/interfaces/ICurrentProcessProvider.md).[`exit`](../../index/interfaces/ICurrentProcessProvider.md#exit)

***

### input

> `readonly` **input**: [`ICurrentProcessInput`](../../index/interfaces/ICurrentProcessInput.md)

What it reads.

#### Inherited from

[`ICurrentProcessProvider`](../../index/interfaces/ICurrentProcessProvider.md).[`input`](../../index/interfaces/ICurrentProcessProvider.md#input)

***

### onSignal

> `readonly` **onSignal**: \<`TSignal`\>(`signals`, `handler`) => [`ISignalSubscription`](../../index/interfaces/ISignalSubscription.md)

Calls `handler` with each signal received among `signals`, which then have no other effect:
with a handler for `"SIGINT"`, Ctrl+C no longer ends the program.

#### Type Parameters

##### TSignal

`TSignal` *extends* [`HandleableSignal`](../../index/type-aliases/HandleableSignal.md)

#### Parameters

##### signals

`TSignal` \| readonly `TSignal`[]

##### handler

(`signal`) => `void` \| `Promise`\<`void`\>

#### Returns

[`ISignalSubscription`](../../index/interfaces/ISignalSubscription.md)

#### Inherited from

[`ICurrentProcessProvider`](../../index/interfaces/ICurrentProcessProvider.md).[`onSignal`](../../index/interfaces/ICurrentProcessProvider.md#onsignal)

***

### output

> `readonly` **output**: [`IArrangedCurrentProcessOutput`](IArrangedCurrentProcessOutput.md)

Where it prints.

#### Overrides

[`ICurrentProcessProvider`](../../index/interfaces/ICurrentProcessProvider.md).[`output`](../../index/interfaces/ICurrentProcessProvider.md#output)

***

### sendSignal

> `readonly` **sendSignal**: (`signal`) => `void`

Sends a signal to our own program.

#### Parameters

##### signal

[`ProcessSignal`](../../index/type-aliases/ProcessSignal.md)

#### Returns

`void`

#### Inherited from

[`ICurrentProcessProvider`](../../index/interfaces/ICurrentProcessProvider.md).[`sendSignal`](../../index/interfaces/ICurrentProcessProvider.md#sendsignal)

***

### waitForExit

> `readonly` **waitForExit**: () => `Promise`\<[`IProcessExit`](../../index/interfaces/IProcessExit.md)\>

Waits for `exit()`, or for a signal that nothing handles. Code that simply returns doesn't end
the program. Every call gives the same answer.

#### Returns

`Promise`\<[`IProcessExit`](../../index/interfaces/IProcessExit.md)\>

***

### waitForSignal

> `readonly` **waitForSignal**: \<`TSignal`\>(`signals`) => `Promise`\<`TSignal`\>

Waits for one of `signals`, and gives the one received. Handles them only until then.

#### Type Parameters

##### TSignal

`TSignal` *extends* [`HandleableSignal`](../../index/type-aliases/HandleableSignal.md)

#### Parameters

##### signals

`TSignal` \| readonly `TSignal`[]

#### Returns

`Promise`\<`TSignal`\>

#### Inherited from

[`ICurrentProcessProvider`](../../index/interfaces/ICurrentProcessProvider.md).[`waitForSignal`](../../index/interfaces/ICurrentProcessProvider.md#waitforsignal)
