[@solidora/time](../../index.md) / [deterministic](../index.md) / IUtcOnlyArrangedTimeProviderBuilder

# Interface: IUtcOnlyArrangedTimeProviderBuilder\<TDate, TExtra, TRules\>

Builds an arranged deterministic UTC-only time provider.

## Extends

- `ICreateTimeProvider`\<[`WithAddonTypeRules`](../../index/type-aliases/WithAddonTypeRules.md)\<[`IUtcOnlyDeterministicTimeProvider`](IUtcOnlyDeterministicTimeProvider.md)\<`TDate`\> & `TExtra`, `TRules`\>\>

## Type Parameters

### TDate

`TDate`

### TExtra

`TExtra` = `unknown`

### TRules

`TRules` *extends* [`IAddonTypeRule`](../../index/interfaces/IAddonTypeRule.md) = [`INoAddonTypeRule`](../../index/interfaces/INoAddonTypeRule.md)

## Methods

### create()

> **create**(): [`WithAddonTypeRules`](../../index/type-aliases/WithAddonTypeRules.md)

Builds the time provider.

#### Returns

[`WithAddonTypeRules`](../../index/type-aliases/WithAddonTypeRules.md)

#### Inherited from

`ICreateTimeProvider.create`
