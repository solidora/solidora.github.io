[@solidora/time-addon-animation-frame](../../index.md) / [deterministic](../index.md) / IAnimationFrameApi

# Interface: IAnimationFrameApi\<TDate\>

[IAnimationFrameScheduler](../../index/interfaces/IAnimationFrameApi.md) for deterministic time providers.

## Extends

- [`IAnimationFrameApi`](../../index/interfaces/IAnimationFrameApi.md)\<`TDate`\>

## Type Parameters

### TDate

`TDate`

## Properties

### pendingCount

> `readonly` **pendingCount**: `number`

Number of pending frame callbacks.

## Methods

### scheduleFrame()

> **scheduleFrame**(`callback`): `IScheduledHandle`

Schedules `callback` once before the next frame.

#### Parameters

##### callback

[`AnimationFrameCallback`](../../index/type-aliases/AnimationFrameCallback.md)

#### Returns

`IScheduledHandle`

#### Inherited from

[`IAnimationFrameApi`](../../index/interfaces/IAnimationFrameApi.md).[`scheduleFrame`](../../index/interfaces/IAnimationFrameApi.md#scheduleframe)
