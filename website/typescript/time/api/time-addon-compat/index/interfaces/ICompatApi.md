[@solidora/time-addon-compat](../../index.md) / [index](../index.md) / ICompatApi

# Interface: ICompatApi\<TDate\>

Compatibility API backed by the time provider clock, timings and timers.

## Type Parameters

### TDate

`TDate`

## Properties

### performance

> `readonly` **performance**: [`ICompatPerformance`](ICompatPerformance.md)

Native-shaped `performance` members.

## Methods

### clearInterval()

> **clearInterval**(`handle`): `void`

Cancels an interval.

#### Parameters

##### handle

`IScheduledHandle`

#### Returns

`void`

***

### clearTimeout()

> **clearTimeout**(`handle`): `void`

Cancels a timeout.

#### Parameters

##### handle

`IScheduledHandle`

#### Returns

`void`

***

### queueMicrotask()

> **queueMicrotask**(`callback`): `void`

Queues `callback` at the next microtask checkpoint.

#### Parameters

##### callback

() => `void`

#### Returns

`void`

***

### setInterval()

> **setInterval**\<`TArgs`\>(`callback`, `millisecondsDelay?`, ...`args`): `IScheduledHandle`

Schedules `callback(...args)` every `millisecondsDelay`; defaults to `0`, with a minimum
effective interval of `1ms`.

#### Type Parameters

##### TArgs

`TArgs` *extends* `unknown`[]

#### Parameters

##### callback

(...`args`) => `void`

##### millisecondsDelay?

`number`

##### args

...`TArgs`

#### Returns

`IScheduledHandle`

***

### setTimeout()

> **setTimeout**\<`TArgs`\>(`callback`, `millisecondsDelay?`, ...`args`): `IScheduledHandle`

Schedules `callback(...args)` after `millisecondsDelay`; defaults to `0`.

#### Type Parameters

##### TArgs

`TArgs` *extends* `unknown`[]

#### Parameters

##### callback

(...`args`) => `void`

##### millisecondsDelay?

`number`

##### args

...`TArgs`

#### Returns

`IScheduledHandle`

#### Throws

None beyond underlying timer behavior.
