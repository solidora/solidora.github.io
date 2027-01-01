[@solidora/web-page](../../index.md) / [index](../index.md) / ElementBuilder

# Type Alias: ElementBuilder\<K\>

> **ElementBuilder**\<`K`\> = (`K` *extends* `"details"` ? `INewDetailsBuilder` : `INewElementBuilder`\<`K`\>) & (`K` *extends* [`VoidElementKind`](VoidElementKind.md) ? `unknown` : [`IContentBuilder`](../interfaces/IContentBuilder.md))

Makes a new element of this kind: its attributes, its content and its listeners.

## Type Parameters

### K

`K` *extends* [`NewElementKind`](NewElementKind.md) = [`NewElementKind`](NewElementKind.md)
