[@solidora/time](../../index.md) / [deterministic](../index.md) / IAddonQueue

# Interface: IAddonQueue

Entries an addon owns on a deterministic provider: they fire with the clock like timers, but
apart from them (no other addon or timer API sees them).

## Properties

### pendingCount

> `readonly` **pendingCount**: `number`

Number of pending entries.

## Methods

### schedule()

> **schedule**(`delay`, `callback`): [`IScheduledHandle`](../../index/interfaces/IScheduledHandle.md)

Runs `callback` once after `delay`; the clock reaches it like any timer.

#### Parameters

##### delay

[`IDurationSpec`](../../index/interfaces/IDurationSpec.md)

##### callback

() => `void`

#### Returns

[`IScheduledHandle`](../../index/interfaces/IScheduledHandle.md)

***

### takeOut()

> **takeOut**(`maxCount`): (() => `void`)[]

Removes up to `maxCount` pending entries and returns their callbacks, oldest first.

#### Parameters

##### maxCount

`number`

#### Returns

(() => `void`)[]
