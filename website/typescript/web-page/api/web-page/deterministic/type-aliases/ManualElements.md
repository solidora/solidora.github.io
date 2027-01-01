[@solidora/web-page](../../index.md) / [deterministic](../index.md) / ManualElements

# Type Alias: ManualElements

> **ManualElements** = \{ readonly \[K in ElementKind \| TypedInput\]: ManualElement\<K\> \} & `object`

The element of each kind, and of each type of input, on a manual page.

## Type Declaration

### any

> `readonly` **any**: [`ManualElement`](ManualElement.md)

### textInput

> `readonly` **textInput**: [`ManualElement`](ManualElement.md)\<`"input"`, [`SelectableElements`](../../index/interfaces/SelectableElements.md)\[`"textInput"`\]\>
