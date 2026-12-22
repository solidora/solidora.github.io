[@solidora/identifier](../../index.md) / [deterministic](../index.md) / IArrangedIdentifierProviderBuilder

# Interface: IArrangedIdentifierProviderBuilder\<TKind\>

Builds an arranged identifier provider offering the declared kinds `TKind`.

## Type Parameters

### TKind

`TKind` *extends* [`IdentifierKind`](../../index/type-aliases/IdentifierKind.md)

## Methods

### create()

> **create**(): [`IIdentifierProvider`](../../index/interfaces/IIdentifierProvider.md)\<`TKind`\>

Builds the identifier provider. Each call reads the declared ids from the first again.

#### Returns

[`IIdentifierProvider`](../../index/interfaces/IIdentifierProvider.md)\<`TKind`\>
