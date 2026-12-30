[@solidora/web-page](../../index.md) / [deterministic](../index.md) / IManualWebPageProviderBuilder

# Interface: IManualWebPageProviderBuilder

Builds a manual provider.

## Methods

### create()

> **create**(): [`IManualWebPageProvider`](IManualWebPageProvider.md)

Builds the provider of a new page, which shares nothing with the others.

#### Returns

[`IManualWebPageProvider`](IManualWebPageProvider.md)

#### Throws

If two elements have the same id, or a "select" has no option for its value.
