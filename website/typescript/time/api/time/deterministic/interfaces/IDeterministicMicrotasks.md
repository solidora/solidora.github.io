[@solidora/time](../../index.md) / [deterministic](../index.md) / IDeterministicMicrotasks

# Interface: IDeterministicMicrotasks

Deterministic [IMicrotasks](../../index/interfaces/IMicrotasks.md) with manual draining.

## Extends

- [`IMicrotasks`](../../index/interfaces/IMicrotasks.md)

## Properties

### pendingCount

> `readonly` **pendingCount**: `number`

Number of queued callbacks.

## Methods

### drain()

> **drain**(): `void`

Runs queued callbacks until empty.

#### Returns

`void`

***

### queue()

> **queue**(`callback`): `void`

Queues `callback` for the next checkpoint.

#### Parameters

##### callback

() => `void`

The callback to run.

#### Returns

`void`

#### Throws

If the time provider is disposed.

#### Inherited from

[`IMicrotasks`](../../index/interfaces/IMicrotasks.md).[`queue`](../../index/interfaces/IMicrotasks.md#queue)
