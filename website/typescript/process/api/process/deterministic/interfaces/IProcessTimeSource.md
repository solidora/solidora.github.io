[@solidora/process](../../index.md) / [deterministic](../index.md) / IProcessTimeSource

# Interface: IProcessTimeSource

What a `delay` needs in tests, such as a manual provider of `@solidora/time`.

## Properties

### scheduler

> `readonly` **scheduler**: `object`

Where the timers are.

#### timers

> `readonly` **timers**: `object`

The timers that the test makes pass.

##### timers.wait()

> **wait**(`delay`, `options?`): `Promise`\<`void`\>

Waits for `delay` to pass, or rejects once `signal` is aborted.

###### Parameters

###### delay

[`IProcessDuration`](IProcessDuration.md)

###### options?

###### signal?

`AbortSignal`

###### Returns

`Promise`\<`void`\>
