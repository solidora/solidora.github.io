[@solidora/time](../../index.md) / [index](../index.md) / IUtcOnlyNativeTimeProviderBuilder

# Interface: IUtcOnlyNativeTimeProviderBuilder\<TDate, TExtra, TRules\>

Builds a native UTC-only time provider.

## Extends

- `ICreateTimeProvider`\<[`WithAddonTypeRules`](../type-aliases/WithAddonTypeRules.md)\<[`IUtcOnlyTimeProvider`](IUtcOnlyTimeProvider.md)\<`TDate`\> & `TExtra`, `TRules`\>\>

## Type Parameters

### TDate

`TDate`

### TExtra

`TExtra` = `unknown`

### TRules

`TRules` *extends* [`IAddonTypeRule`](IAddonTypeRule.md) = [`INoAddonTypeRule`](INoAddonTypeRule.md)

## Methods

### create()

> **create**(): [`WithAddonTypeRules`](../type-aliases/WithAddonTypeRules.md)

Builds the time provider.

#### Returns

[`WithAddonTypeRules`](../type-aliases/WithAddonTypeRules.md)

#### Inherited from

`ICreateTimeProvider.create`
