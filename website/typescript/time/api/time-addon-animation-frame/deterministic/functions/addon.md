[@solidora/time-addon-animation-frame](../../index.md) / [deterministic](../index.md) / addon

# Function: addon()

> **addon**\<`TDate`\>(`options?`): `IDeterministicAddon`\<`TDate`, [`WithAnimationFrameApi`](../type-aliases/WithAnimationFrameApi.md)\<`TDate`\>\>

Deterministic animation-frame addon. Adds `scheduler.animation`, whose frames fire every
`1000 / hostFramesRate` milliseconds of the clock.

## Type Parameters

### TDate

`TDate`

## Parameters

### options?

[`IAnimationFrameOptions`](../interfaces/IAnimationFrameOptions.md)

The options.

## Returns

`IDeterministicAddon`\<`TDate`, [`WithAnimationFrameApi`](../type-aliases/WithAnimationFrameApi.md)\<`TDate`\>\>

The addon.

## Throws

If `hostFramesRate` is not a positive number.
