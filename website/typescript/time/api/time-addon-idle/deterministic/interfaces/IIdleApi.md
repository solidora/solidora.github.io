[@solidora/time-addon-idle](../../index.md) / [deterministic](../index.md) / IIdleApi

# Interface: IIdleApi

[IIdleApi](../../index/interfaces/IIdleApi.md) for deterministic time providers; pending idle callbacks run only when explicitly
drained.

## Extends

- [`IIdleApi`](../../index/interfaces/IIdleApi.md)

## Properties

### pendingCount

> `readonly` **pendingCount**: `number`

Number of pending idle callbacks.

## Methods

### drain()

> **drain**(`maxCount?`): `number`

Runs up to `maxCount` pending idle callbacks, oldest first.

#### Parameters

##### maxCount?

`number`

Maximum callbacks to run; omit to run all pending.

#### Returns

`number`

Number of callbacks run.

***

### request()

> **request**(`callback`, `options?`): `IScheduledHandle`

Schedules `callback` once for idle time.
System time providers use the host's native implementation; deterministic time providers wait for
[IDeterministicIdleApi.drain](#drain).
Dispose the returned handle to cancel; disposing an already-run or disposed handle is a no-op.

#### Parameters

##### callback

(`deadline`) => `void`

##### options?

[`IIdleRequestOptions`](../../index/interfaces/IIdleRequestOptions.md)

#### Returns

`IScheduledHandle`

#### Inherited from

[`IIdleApi`](../../index/interfaces/IIdleApi.md).[`request`](../../index/interfaces/IIdleApi.md#request)
