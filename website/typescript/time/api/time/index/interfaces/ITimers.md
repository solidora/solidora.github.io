[@solidora/time](../../index.md) / [index](../index.md) / ITimers

# Interface: ITimers

Schedules and cancels timers.

## Extended by

- [`IDeterministicTimers`](../../deterministic/interfaces/IDeterministicTimers.md)

## Methods

### every()

> **every**(`delay`, `callback`, `options?`): [`IScheduledHandle`](IScheduledHandle.md)

Fixed-interval timer.

#### Parameters

##### delay

[`IDurationSpec`](IDurationSpec.md)

##### callback

() => `void`

##### options?

`ITimerOptions`

#### Returns

[`IScheduledHandle`](IScheduledHandle.md)

#### Throws

If the time provider is disposed.

***

### once()

> **once**(`delay`, `callback`, `options?`): [`IScheduledHandle`](IScheduledHandle.md)

One-shot timer.

#### Parameters

##### delay

[`IDurationSpec`](IDurationSpec.md)

##### callback

() => `void`

##### options?

`ITimerOptions`

#### Returns

[`IScheduledHandle`](IScheduledHandle.md)

#### Throws

If the time provider is disposed.

***

### recurring()

> **recurring**(`callback`, `initialDelay?`, `options?`): [`IScheduledHandle`](IScheduledHandle.md)

Dynamic recurrence; `false` stops it.

#### Parameters

##### callback

() => `false` \| [`IDurationSpec`](IDurationSpec.md)

##### initialDelay?

[`IDurationSpec`](IDurationSpec.md)

##### options?

`ITimerOptions`

#### Returns

[`IScheduledHandle`](IScheduledHandle.md)

#### Throws

If the time provider is disposed.

***

### wait()

> **wait**(`delay`, `options?`): `Promise`\<`void`\>

Promise variant of [ITimers.once](#once).

#### Parameters

##### delay

[`IDurationSpec`](IDurationSpec.md)

##### options?

`ITimerOptions`

#### Returns

`Promise`\<`void`\>

#### Throws

If the time provider is disposed.
