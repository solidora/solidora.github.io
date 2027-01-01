[@solidora/web-page](../../index.md) / [deterministic](../index.md) / ElementActor

# Type Alias: ElementActor\<K\>

> **ElementActor**\<`K`\> = `K` *extends* `"input"` \| `"textarea"` \| [`TypedInput`](../../index/type-aliases/TypedInput.md) ? [`ITextFieldActor`](../interfaces/ITextFieldActor.md) : `K` *extends* `"select"` ? [`ISelectActor`](../interfaces/ISelectActor.md) : [`IElementActor`](../interfaces/IElementActor.md)

What the actor can do on each kind of element.

## Type Parameters

### K

`K` *extends* [`ElementKind`](../../index/type-aliases/ElementKind.md) \| [`TypedInput`](../../index/type-aliases/TypedInput.md) = [`ElementKind`](../../index/type-aliases/ElementKind.md)
