[@solidora/web-page](../../index.md) / [deterministic](../index.md) / IDeterministicWebPageProviderBuilder

# Interface: IDeterministicWebPageProviderBuilder\<TAdded\>

Starts building a deterministic provider: add the addons, if any, then pick the mode.

## Type Parameters

### TAdded

`TAdded` = `unknown`

## Methods

### asManual()

> **asManual**(`configure?`): [`IManualWebPageProviderBuilder`](IManualWebPageProviderBuilder.md)\<`TAdded`\>

A page in memory, whose actor is the test: `page.actor` and the `actor` of each element.
`configure` declares what it is at first, and it is empty otherwise.

#### Parameters

##### configure?

(`manual`) => [`IManualWebPageOptions`](IManualWebPageOptions.md)

#### Returns

[`IManualWebPageProviderBuilder`](IManualWebPageProviderBuilder.md)\<`TAdded`\>

#### Throws

If `configure` is not a function returning the options it was given.

***

### use()

> **use**\<`TSurface`\>(`addon`): `IDeterministicWebPageProviderBuilder`\<`TAdded` & `TSurface`\>

Adds an addon to the providers, e.g. `use(addon())`.

#### Type Parameters

##### TSurface

`TSurface` *extends* `object`

#### Parameters

##### addon

[`IAddon`](../../index/interfaces/IAddon.md)\<`TSurface`, [`IManualAddonHost`](IManualAddonHost.md)\>

#### Returns

`IDeterministicWebPageProviderBuilder`\<`TAdded` & `TSurface`\>

A new builder: this one stays as it is.

#### Throws

If it is the function that makes the addon, which has to be called.

#### Throws

If an addon of the same name is already used.
