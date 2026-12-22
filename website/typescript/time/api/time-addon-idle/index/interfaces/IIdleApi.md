[@solidora/time-addon-idle](../../index.md) / [index](../index.md) / IIdleApi

# Interface: IIdleApi

Idle scheduling API exposed as `timeProvider.scheduler.idle`.

## Extended by

- [`IIdleApi`](../../deterministic/interfaces/IIdleApi.md)

## Methods

### request()

> **request**(`callback`, `options?`): `IScheduledHandle`

Schedules `callback` once for idle time.
System time providers use the host's native implementation; deterministic time providers wait for
[IDeterministicIdleApi.drain](../../deterministic/interfaces/IIdleApi.md#drain).
Dispose the returned handle to cancel; disposing an already-run or disposed handle is a no-op.

#### Parameters

##### callback

(`deadline`) => `void`

##### options?

[`IIdleRequestOptions`](IIdleRequestOptions.md)

#### Returns

`IScheduledHandle`
