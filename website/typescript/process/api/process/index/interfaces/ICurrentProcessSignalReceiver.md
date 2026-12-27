[@solidora/process](../../index.md) / [index](../index.md) / ICurrentProcessSignalReceiver

# Interface: ICurrentProcessSignalReceiver

Receives the signals sent to our program.

## Extended by

- [`ICurrentProcessProvider`](ICurrentProcessProvider.md)

## Properties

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
