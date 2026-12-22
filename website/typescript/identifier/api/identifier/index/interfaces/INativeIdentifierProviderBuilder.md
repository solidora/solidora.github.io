[@solidora/identifier](../../index.md) / [index](../index.md) / INativeIdentifierProviderBuilder

# Interface: INativeIdentifierProviderBuilder\<TKind\>

Builds a native identifier provider offering the kinds `TKind`.

## Type Parameters

### TKind

`TKind` *extends* [`IdentifierKind`](../type-aliases/IdentifierKind.md)

## Methods

### create()

> **create**(): [`IIdentifierProvider`](IIdentifierProvider.md)\<`TKind`\>

Builds the identifier provider. Each call starts a provider with its own ordering state.

#### Returns

[`IIdentifierProvider`](IIdentifierProvider.md)\<`TKind`\>

#### Throws

If the runtime lacks `crypto.getRandomValues`.
