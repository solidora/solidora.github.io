[@solidora/time-addon-compat](../../index.md) / [index](../index.md) / WithCompatAnimationFrameAliases

# Type Alias: WithCompatAnimationFrameAliases\<TScheduleFrame\>

> **WithCompatAnimationFrameAliases**\<`TScheduleFrame`\> = `object`

Adds `compat.requestAnimationFrame`/`cancelAnimationFrame`, present when the provider has both
the compat and the animation-frame addons.

## Type Parameters

### TScheduleFrame

`TScheduleFrame`

The animation-frame addon's `scheduleFrame`.

## Properties

### compat

> **compat**: `object`

#### cancelAnimationFrame

> `readonly` **cancelAnimationFrame**: (`handle`) => `void`

Cancels an animation frame callback; a no-op after it ran.

##### Parameters

###### handle

`IScheduledHandle`

##### Returns

`void`

#### requestAnimationFrame

> `readonly` **requestAnimationFrame**: `TScheduleFrame`

The animation-frame addon's `scheduler.animation.scheduleFrame`.
