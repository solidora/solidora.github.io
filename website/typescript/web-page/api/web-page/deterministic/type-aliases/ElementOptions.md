[@solidora/web-page](../../index.md) / [deterministic](../index.md) / ElementOptions

# Type Alias: ElementOptions\<K\>

> **ElementOptions**\<`K`\> = `object` & `{ readonly [P in OwnKey & keyof SelectableElements[K]]?: SelectableElements[K][P] }`

How an element is at first.

## Type Parameters

### K

`K` *extends* [`ElementKind`](../../index/type-aliases/ElementKind.md) \| [`TypedInput`](../../index/type-aliases/TypedInput.md) = [`ElementKind`](../../index/type-aliases/ElementKind.md)

## Type Declaration

### attributes?

> `readonly` `optional` **attributes?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Its other attributes, e.g. `{ href: "/help" }`.

### classNames?

> `readonly` `optional` **classNames?**: readonly `string`[]

### id?

> `readonly` `optional` **id?**: `string`

Only one element can have it.

### textContent?

> `readonly` `optional` **textContent?**: `string`

Its own text, before the elements that it contains.
