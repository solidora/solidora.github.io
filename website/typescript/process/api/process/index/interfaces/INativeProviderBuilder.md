[@solidora/process](../../index.md) / [index](../index.md) / INativeProviderBuilder

# Interface: INativeProviderBuilder\<TProvider\>

Builds a native provider.

## Type Parameters

### TProvider

`TProvider`

## Methods

### create()

> **create**(): `TProvider`

Builds the provider.

#### Returns

`TProvider`

#### Throws

If the runtime has no `node:child_process`, as browsers.
