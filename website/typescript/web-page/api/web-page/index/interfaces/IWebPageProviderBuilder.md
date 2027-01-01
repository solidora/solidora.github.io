[@solidora/web-page](../../index.md) / [index](../index.md) / IWebPageProviderBuilder

# Interface: IWebPageProviderBuilder\<TAdded\>

Starts building a provider: add the addons, if any, then pick the mode.

## Type Parameters

### TAdded

`TAdded` = `unknown`

## Methods

### asNative()

> **asNative**(`configure?`): [`INativeWebPageProviderBuilder`](INativeWebPageProviderBuilder.md)\<`TAdded`\>

The page that the code runs in, through `document`. `configure` declares what it is at first, and
it stays as it is otherwise.

#### Parameters

##### configure?

(`native`) => [`INativeWebPageOptions`](INativeWebPageOptions.md)

#### Returns

[`INativeWebPageProviderBuilder`](INativeWebPageProviderBuilder.md)\<`TAdded`\>

#### Throws

If `configure` is not a function returning the options it was given.

***

### use()

> **use**\<`TSurface`\>(`addon`): `IWebPageProviderBuilder`\<`TAdded` & `TSurface`\>

Adds an addon to the providers, e.g. `use(addon())`.

#### Type Parameters

##### TSurface

`TSurface` *extends* `object`

#### Parameters

##### addon

[`IAddon`](IAddon.md)\<`TSurface`, [`INativeAddonHost`](INativeAddonHost.md)\>

#### Returns

`IWebPageProviderBuilder`\<`TAdded` & `TSurface`\>

A new builder: this one stays as it is.

#### Throws

If it is the function that makes the addon, which has to be called.

#### Throws

If an addon of the same name is already used.
