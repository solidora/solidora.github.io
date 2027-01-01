[@solidora/web-page](../../index.md) / [index](../index.md) / ElementDeclaration

# Type Alias: ElementDeclaration\<K\>

> **ElementDeclaration**\<`K`\> = `{ readonly [C in K]: DeclarationOf<C> }`\[`K`\]

A new element, as an object, e.g.
`{ kind: "li", attributes: { class: "task" }, content: ["Buy bread"], onClick: open }`.

## Type Parameters

### K

`K` *extends* [`NewElementKind`](NewElementKind.md) = [`NewElementKind`](NewElementKind.md)
