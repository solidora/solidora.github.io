[@solidora/time](../../index.md) / [index](../index.md) / IMicrotasks

# Interface: IMicrotasks

Queues callbacks for the next microtask checkpoint.

## Extended by

- [`IDeterministicMicrotasks`](../../deterministic/interfaces/IDeterministicMicrotasks.md)

## Methods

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
