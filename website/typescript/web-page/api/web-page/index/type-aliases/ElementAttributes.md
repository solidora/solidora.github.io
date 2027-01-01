[@solidora/web-page](../../index.md) / [index](../index.md) / ElementAttributes

# Type Alias: ElementAttributes\<K\>

> **ElementAttributes**\<`K`\> = `{ readonly [C in K]: AttributesOfElement<NewElement<C>> & AriaOfElement & FirstAttributesOf<C> & CustomAttributes }`\[`K`\]

The attributes of a new element, by their name in HTML, with the types of its kind. Those that are
`undefined` are left out.

## Type Parameters

### K

`K` *extends* [`NewElementKind`](NewElementKind.md) = [`NewElementKind`](NewElementKind.md)
