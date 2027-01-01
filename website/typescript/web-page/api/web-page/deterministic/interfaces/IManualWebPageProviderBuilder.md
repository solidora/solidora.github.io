[@solidora/web-page](../../index.md) / [deterministic](../index.md) / IManualWebPageProviderBuilder

# Interface: IManualWebPageProviderBuilder\<TAdded\>

Builds a manual provider. `TAdded` is what its addons add to it.

## Type Parameters

### TAdded

`TAdded` = `unknown`

## Methods

### create()

> **create**(): [`IManualWebPageProvider`](IManualWebPageProvider.md) & `TAdded`

Builds the provider of a new page, which shares nothing with the others.

#### Returns

[`IManualWebPageProvider`](IManualWebPageProvider.md) & `TAdded`

#### Throws

If a "select" of the initial body has no option for its value.

#### Throws

If an addon adds what the page already has.
