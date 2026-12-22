[@solidora/time-addon-animation-frame](../../index.md) / [index](../index.md) / IAnimationFrameApi

# Interface: IAnimationFrameApi\<TDate\>

Animation-frame API exposed by the addon.

## Extended by

- [`IAnimationFrameApi`](../../deterministic/interfaces/IAnimationFrameApi.md)

## Type Parameters

### TDate

`TDate`

## Methods

### scheduleFrame()

> **scheduleFrame**(`callback`): `IScheduledHandle`

Schedules `callback` once before the next frame.

#### Parameters

##### callback

[`AnimationFrameCallback`](../type-aliases/AnimationFrameCallback.md)

#### Returns

`IScheduledHandle`
