[@solidora/web-page](../../index.md) / [index](../index.md) / IAddon

# Interface: IAddon\<TSurface, THost\>

Adds something to a provider. `THost` says for which modes it is: by default, for all of them.
With [INativeAddonHost](INativeAddonHost.md) or `IManualAddonHost`, the other builder doesn't take it.

## Type Parameters

### TSurface

`TSurface` *extends* `object`

### THost

`THost` *extends* [`IAddonHost`](IAddonHost.md) = [`IAddonHost`](IAddonHost.md)

## Properties

### name

> `readonly` **name**: `string`

Names the addon in errors. A provider can't use two addons of the same name.

## Methods

### attach()

> **attach**(`host`): `TSurface`

Runs once for each provider, when its initial body is there. The members of what it returns
become members of the provider, which must not have them yet.

#### Parameters

##### host

`THost`

#### Returns

`TSurface`
