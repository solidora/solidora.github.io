[@solidora/time](../../index.md) / [index](../index.md) / IAddon

# Interface: IAddon\<TDate, TSurface, TRule\>

An addon for any time provider. `attach` runs once per created provider and returns what the
addon adds to it: nested objects are merged into the provider's existing ones (e.g.
`{ scheduler: { idle } }` adds `scheduler.idle`), other values are added as they are.

## Extends

- `IAddonBase`\<`TRule`\>

## Type Parameters

### TDate

`TDate`

### TSurface

`TSurface` *extends* `object`

### TRule

`TRule` *extends* [`IAddonTypeRule`](IAddonTypeRule.md) = [`INoAddonTypeRule`](INoAddonTypeRule.md)

## Properties

### name

> `readonly` **name**: `string`

Names the addon in errors; `use()` throws when two addons share a name.

#### Inherited from

[`IDeterministicAddon`](../../deterministic/interfaces/IDeterministicAddon.md).[`name`](../../deterministic/interfaces/IDeterministicAddon.md#name)

***

### typeRule?

> `readonly` `optional` **typeRule?**: `TRule`

Type only, never set: the [IAddonTypeRule](IAddonTypeRule.md) matching `complete()`.

#### Inherited from

`IAddonBase.typeRule`

## Methods

### attach()

> **attach**(`host`): `TSurface`

#### Parameters

##### host

[`IAddonHost`](IAddonHost.md)\<`TDate`\>

#### Returns

`TSurface`

***

### complete()?

> `optional` **complete**(`provider`): `object` \| `undefined`

Adds more once every addon is attached, from what the provider then has (e.g. aliases of
another addon's members); its result is merged like [IAddon.attach](#attach)'s.

#### Parameters

##### provider

`object`

#### Returns

`object` \| `undefined`

#### Inherited from

`IAddonBase.complete`
