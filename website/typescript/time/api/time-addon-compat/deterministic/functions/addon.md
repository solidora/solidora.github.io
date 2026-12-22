[@solidora/time-addon-compat](../../index.md) / [deterministic](../index.md) / addon

# Function: addon()

> **addon**\<`TDate`\>(): `IAddon`\<`TDate`, [`WithCompatApi`](../../index/type-aliases/WithCompatApi.md)\<`TDate`\>, [`ICompatAliasesRule`](../../index/interfaces/ICompatAliasesRule.md)\>

Compat addon for deterministic time providers. Adds `compat`, plus native-shaped aliases of the
idle and animation-frame addons when the provider has them.

## Type Parameters

### TDate

`TDate`

## Returns

`IAddon`\<`TDate`, [`WithCompatApi`](../../index/type-aliases/WithCompatApi.md)\<`TDate`\>, [`ICompatAliasesRule`](../../index/interfaces/ICompatAliasesRule.md)\>

The addon.
