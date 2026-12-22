[@solidora/time](../../index.md) / [deterministic](../index.md) / IDeterministicAddon

# Interface: IDeterministicAddon\<TDate, TSurface, TRule\>

An addon that needs a deterministic time provider; see [IAddon](../../index/interfaces/IAddon.md).

## Extends

- `IAddonBase`\<`TRule`\>

## Type Parameters

### TDate

`TDate`

### TSurface

`TSurface` *extends* `object`

### TRule

`TRule` *extends* [`IAddonTypeRule`](../../index/interfaces/IAddonTypeRule.md) = [`INoAddonTypeRule`](../../index/interfaces/INoAddonTypeRule.md)

## Properties

### name

> `readonly` **name**: `string`

Names the addon in errors; `use()` throws when two addons share a name.

#### Inherited from

`IAddonBase.name`

***

### typeRule?

> `readonly` `optional` **typeRule?**: `TRule`

Type only, never set: the [IAddonTypeRule](../../index/interfaces/IAddonTypeRule.md) matching `complete()`.

#### Inherited from

`IAddonBase.typeRule`

## Methods

### attach()

> **attach**(`host`): `TSurface`

#### Parameters

##### host

[`IDeterministicAddonHost`](IDeterministicAddonHost.md)\<`TDate`\>

#### Returns

`TSurface`

***

### complete()?

> `optional` **complete**(`provider`): `object` \| `undefined`

Adds more once every addon is attached, from what the provider then has (e.g. aliases of
another addon's members); its result is merged like [IAddon.attach](../../index/interfaces/IAddon.md#attach)'s.

#### Parameters

##### provider

`object`

#### Returns

`object` \| `undefined`

#### Inherited from

`IAddonBase.complete`
