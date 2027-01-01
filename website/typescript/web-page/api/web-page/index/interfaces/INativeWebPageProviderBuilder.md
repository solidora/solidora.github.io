[@solidora/web-page](../../index.md) / [index](../index.md) / INativeWebPageProviderBuilder

# Interface: INativeWebPageProviderBuilder\<TAdded\>

Builds a native provider. `TAdded` is what its addons add to it.

## Type Parameters

### TAdded

`TAdded` = `unknown`

## Methods

### create()

> **create**(): [`IWebPageProvider`](IWebPageProvider.md)\<[`SelectableElements`](SelectableElements.md)\> & `TAdded`

Builds the provider. Every one gives the same page, and an initial body replaces its content each
time.

#### Returns

[`IWebPageProvider`](IWebPageProvider.md)\<[`SelectableElements`](SelectableElements.md)\> & `TAdded`

#### Throws

If there is no page, as on a server, or if a "select" of the initial body has
no option for its value.

#### Throws

If there is an initial body, but the page has no body yet, or if an addon adds
what the page already has.
