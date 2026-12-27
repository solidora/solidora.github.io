[@solidora/process](../../index.md) / [index](../index.md) / ICurrentProcessProvider

# Interface: ICurrentProcessProvider

Our own program: what a started one has, seen from the inside.

## Extends

- [`ICurrentProcessSignalReceiver`](ICurrentProcessSignalReceiver.md)

## Extended by

- [`IArrangedCurrentProcessProvider`](../../deterministic/interfaces/IArrangedCurrentProcessProvider.md)

## Properties

### args

> `readonly` **args**: readonly `string`[]

What the program was started with, after the runtime and the script.

***

### errorOutput

> `readonly` **errorOutput**: [`ICurrentProcessOutput`](ICurrentProcessOutput.md)

Where it prints errors and warnings.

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

***

### input

> `readonly` **input**: [`ICurrentProcessInput`](ICurrentProcessInput.md)

What it reads.

***

### onSignal

> `readonly` **onSignal**: \<`TSignal`\>(`signals`, `handler`) => [`ISignalSubscription`](ISignalSubscription.md)

Calls `handler` with each signal received among `signals`, which then have no other effect:
with a handler for `"SIGINT"`, Ctrl+C no longer ends the program.

#### Type Parameters

##### TSignal

`TSignal` *extends* [`HandleableSignal`](../type-aliases/HandleableSignal.md)

#### Parameters

##### signals

`TSignal` \| readonly `TSignal`[]

##### handler

(`signal`) => `void` \| `Promise`\<`void`\>

#### Returns

[`ISignalSubscription`](ISignalSubscription.md)

#### Inherited from

[`ICurrentProcessSignalReceiver`](ICurrentProcessSignalReceiver.md).[`onSignal`](ICurrentProcessSignalReceiver.md#onsignal)

***

### output

> `readonly` **output**: [`ICurrentProcessOutput`](ICurrentProcessOutput.md)

Where it prints.

***

### sendSignal

> `readonly` **sendSignal**: (`signal`) => `void`

Sends a signal to our own program.

#### Parameters

##### signal

[`ProcessSignal`](../type-aliases/ProcessSignal.md)

#### Returns

`void`

***

### waitForSignal

> `readonly` **waitForSignal**: \<`TSignal`\>(`signals`) => `Promise`\<`TSignal`\>

Waits for one of `signals`, and gives the one received. Handles them only until then.

#### Type Parameters

##### TSignal

`TSignal` *extends* [`HandleableSignal`](../type-aliases/HandleableSignal.md)

#### Parameters

##### signals

`TSignal` \| readonly `TSignal`[]

#### Returns

`Promise`\<`TSignal`\>

#### Inherited from

[`ICurrentProcessSignalReceiver`](ICurrentProcessSignalReceiver.md).[`waitForSignal`](ICurrentProcessSignalReceiver.md#waitforsignal)
