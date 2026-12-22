[@solidora/time-addon-idle](../../index.md) / [deterministic](../index.md) / addon

# Function: addon()

> **addon**\<`TDate`\>(): `IDeterministicAddon`\<`TDate`, [`WithIdleApi`](../type-aliases/WithIdleApi.md)\>

Idle addon for deterministic time providers. Adds `scheduler.idle`, whose callbacks run when
drained with `timeProvider.scheduler.idle.drain()`.

## Type Parameters

### TDate

`TDate`

## Returns

`IDeterministicAddon`\<`TDate`, [`WithIdleApi`](../type-aliases/WithIdleApi.md)\>

The addon.
