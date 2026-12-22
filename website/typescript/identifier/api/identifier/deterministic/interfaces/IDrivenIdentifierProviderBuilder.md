[@solidora/identifier](../../index.md) / [deterministic](../index.md) / IDrivenIdentifierProviderBuilder

# Interface: IDrivenIdentifierProviderBuilder\<TKind\>

Builds a driven identifier provider offering the kinds `TKind`.

## Type Parameters

### TKind

`TKind` *extends* [`IdentifierKind`](../../index/type-aliases/IdentifierKind.md)

## Methods

### create()

> **create**(): [`IIdentifierProvider`](../../index/interfaces/IIdentifierProvider.md)\<`TKind`\>

Builds the identifier provider. Each call starts a provider with its own ordering state.

#### Returns

[`IIdentifierProvider`](../../index/interfaces/IIdentifierProvider.md)\<`TKind`\>
