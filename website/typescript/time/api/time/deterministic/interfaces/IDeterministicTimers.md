[@solidora/time](../../index.md) / [deterministic](../index.md) / IDeterministicTimers

# Interface: IDeterministicTimers

Deterministic [ITimers](../../index/interfaces/ITimers.md); the queries skip addon entries such as animation frames.

## Extends

- [`ITimers`](../../index/interfaces/ITimers.md)

## Properties

### lastDueTime

> `readonly` **lastDueTime**: [`EpochMilliseconds`](../../index/type-aliases/EpochMilliseconds.md) \| `undefined`

Wall time the last pending timer fires at, or `undefined`.

***

### nextDueTime

> `readonly` **nextDueTime**: [`EpochMilliseconds`](../../index/type-aliases/EpochMilliseconds.md) \| `undefined`

Wall time the next timer fires at, or `undefined`.

***

### pendingCount

> `readonly` **pendingCount**: `number`

Number of pending timers.

## Methods

### every()

> **every**(`delay`, `callback`, `options?`): [`IScheduledHandle`](../../index/interfaces/IScheduledHandle.md)

Fixed-interval timer.

#### Parameters

##### delay

[`IDurationSpec`](../../index/interfaces/IDurationSpec.md)

##### callback

() => `void`

##### options?

`ITimerOptions`

#### Returns

[`IScheduledHandle`](../../index/interfaces/IScheduledHandle.md)

#### Throws

If the time provider is disposed.

#### Inherited from

[`ITimers`](../../index/interfaces/ITimers.md).[`every`](../../index/interfaces/ITimers.md#every)

***

### once()

> **once**(`delay`, `callback`, `options?`): [`IScheduledHandle`](../../index/interfaces/IScheduledHandle.md)

One-shot timer.

#### Parameters

##### delay

[`IDurationSpec`](../../index/interfaces/IDurationSpec.md)

##### callback

() => `void`

##### options?

`ITimerOptions`

#### Returns

[`IScheduledHandle`](../../index/interfaces/IScheduledHandle.md)

#### Throws

If the time provider is disposed.

#### Inherited from

[`ITimers`](../../index/interfaces/ITimers.md).[`once`](../../index/interfaces/ITimers.md#once)

***

### recurring()

> **recurring**(`callback`, `initialDelay?`, `options?`): [`IScheduledHandle`](../../index/interfaces/IScheduledHandle.md)

Dynamic recurrence; `false` stops it.

#### Parameters

##### callback

() => `false` \| [`IDurationSpec`](../../index/interfaces/IDurationSpec.md)

##### initialDelay?

[`IDurationSpec`](../../index/interfaces/IDurationSpec.md)

##### options?

`ITimerOptions`

#### Returns

[`IScheduledHandle`](../../index/interfaces/IScheduledHandle.md)

#### Throws

If the time provider is disposed.

#### Inherited from

[`ITimers`](../../index/interfaces/ITimers.md).[`recurring`](../../index/interfaces/ITimers.md#recurring)

***

### wait()

> **wait**(`delay`, `options?`): `Promise`\<`void`\>

Promise variant of [ITimers.once](../../index/interfaces/ITimers.md#once).

#### Parameters

##### delay

[`IDurationSpec`](../../index/interfaces/IDurationSpec.md)

##### options?

`ITimerOptions`

#### Returns

`Promise`\<`void`\>

#### Throws

If the time provider is disposed.

#### Inherited from

[`ITimers`](../../index/interfaces/ITimers.md).[`wait`](../../index/interfaces/ITimers.md#wait)
