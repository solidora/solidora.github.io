[@solidora/web-page](../../index.md) / [deterministic](../index.md) / ElementUser

# Type Alias: ElementUser\<K\>

> **ElementUser**\<`K`\> = `K` *extends* `"input"` \| `"textarea"` \| [`TypedInput`](../../index/type-aliases/TypedInput.md) ? [`ITextFieldUser`](../interfaces/ITextFieldUser.md) : `K` *extends* `"select"` ? [`ISelectUser`](../interfaces/ISelectUser.md) : [`IElementUser`](../interfaces/IElementUser.md)

What the user can do on each kind of element.

## Type Parameters

### K

`K` *extends* [`ElementKind`](../../index/type-aliases/ElementKind.md) \| [`TypedInput`](../../index/type-aliases/TypedInput.md) = [`ElementKind`](../../index/type-aliases/ElementKind.md)
