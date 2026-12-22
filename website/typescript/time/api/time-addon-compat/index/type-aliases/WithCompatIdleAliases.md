[@solidora/time-addon-compat](../../index.md) / [index](../index.md) / WithCompatIdleAliases

# Type Alias: WithCompatIdleAliases\<TRequest\>

> **WithCompatIdleAliases**\<`TRequest`\> = `object`

Adds `compat.requestIdleCallback`/`cancelIdleCallback`, present when the provider has both the
compat and the idle addons.

## Type Parameters

### TRequest

`TRequest`

The idle addon's `request`.

## Properties

### compat

> **compat**: `object`

#### cancelIdleCallback

> `readonly` **cancelIdleCallback**: (`handle`) => `void`

Cancels an idle callback; a no-op after it ran.

##### Parameters

###### handle

`IScheduledHandle`

##### Returns

`void`

#### requestIdleCallback

> `readonly` **requestIdleCallback**: `TRequest`

The idle addon's `scheduler.idle.request`.
