[@solidora/web-page](../../index.md) / [deterministic](../index.md) / ManualElement

# Type Alias: ManualElement\<K, TElement\>

> **ManualElement**\<`K`, `TElement`\> = `object` & [`IElementOnPage`](../../index/interfaces/IElementOnPage.md)\<`ManualElement`\<`K`, `TElement`\>, [`ManualElements`](ManualElements.md)\> & `TElement`

An element of a manual page: the same as in production, and what the actor does on it.

## Type Parameters

### K

`K` *extends* [`ElementKind`](../../index/type-aliases/ElementKind.md) \| [`TypedInput`](../../index/type-aliases/TypedInput.md) = [`ElementKind`](../../index/type-aliases/ElementKind.md)

### TElement

`TElement` = [`SelectableElements`](../../index/interfaces/SelectableElements.md)\[`K`\]

## Type Declaration

### actor

> `readonly` **actor**: [`ElementActor`](ElementActor.md)\<`K`\>
