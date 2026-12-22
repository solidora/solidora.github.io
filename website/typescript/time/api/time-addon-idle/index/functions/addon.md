[@solidora/time-addon-idle](../../index.md) / [index](../index.md) / addon

# Function: addon()

> **addon**\<`TDate`\>(): `IAddon`\<`TDate`, [`WithIdleApi`](../type-aliases/WithIdleApi.md)\>

System idle addon. Adds `scheduler.idle` backed by the host's
`requestIdleCallback`/`cancelIdleCallback`.

## Type Parameters

### TDate

`TDate`

## Returns

`IAddon`\<`TDate`, [`WithIdleApi`](../type-aliases/WithIdleApi.md)\>

The addon.
