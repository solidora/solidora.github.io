[@solidora/process](../../index.md) / [index](../index.md) / IProviderBuilder

# Interface: IProviderBuilder\<TProvider\>

Starts building a provider: pick the mode first.

## Type Parameters

### TProvider

`TProvider`

## Methods

### asNative()

> **asNative**(): [`INativeProviderBuilder`](INativeProviderBuilder.md)\<`TProvider`\>

The real thing, through `node:child_process` and `node:process`.

#### Returns

[`INativeProviderBuilder`](INativeProviderBuilder.md)\<`TProvider`\>
