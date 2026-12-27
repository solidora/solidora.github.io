[@solidora/time](../../index.md) / [index](../index.md) / IUtcOnlyTimeProviderBuilder

# Interface: IUtcOnlyTimeProviderBuilder\<TDate, TExtra, TRules\>

Entry point for building a system UTC-only time provider: add addons, then pick the mode.

## Type Parameters

### TDate

`TDate`

### TExtra

`TExtra` = `unknown`

### TRules

`TRules` *extends* [`IAddonTypeRule`](IAddonTypeRule.md) = [`INoAddonTypeRule`](INoAddonTypeRule.md)

## Methods

### asNative()

> **asNative**(): [`IUtcOnlyNativeTimeProviderBuilder`](IUtcOnlyNativeTimeProviderBuilder.md)\<`TDate`, `TExtra`, `TRules`\>

Starts a native time provider, backed by the host's clock, timers and microtasks.

#### Returns

[`IUtcOnlyNativeTimeProviderBuilder`](IUtcOnlyNativeTimeProviderBuilder.md)\<`TDate`, `TExtra`, `TRules`\>

***

### use()

> **use**\<`TSurface`, `TRule`\>(`addon`): `IUtcOnlyTimeProviderBuilder`\<`TDate`, `TExtra` & `TSurface`, `TRules` \| `TRule`\>

Adds an addon: call its factory, e.g. `use(addon())`.

#### Type Parameters

##### TSurface

`TSurface` *extends* `object`

##### TRule

`TRule` *extends* [`IAddonTypeRule`](IAddonTypeRule.md) = [`INoAddonTypeRule`](INoAddonTypeRule.md)

#### Parameters

##### addon

[`IAddon`](IAddon.md)\<`TDate`, `TSurface`, `TRule`\>

The addon.

#### Returns

`IUtcOnlyTimeProviderBuilder`\<`TDate`, `TExtra` & `TSurface`, `TRules` \| `TRule`\>

A new builder; this one is unchanged.

#### Throws

If an addon of the same name was already added.
