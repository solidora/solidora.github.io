[@solidora/web-page](../../index.md) / [index](../index.md) / IElementFilter

# Interface: IElementFilter

What elements must have, all of it.

## Properties

### attributes?

> `readonly` `optional` **attributes?**: `Readonly`\<`Record`\<`string`, `string` \| `true`\>\>

The value of each attribute, or `true` for any value, e.g. `{ title: "Help", required: true }`.

***

### classNames?

> `readonly` `optional` **classNames?**: readonly `string`[]

Any class, even one that a selector can't have, e.g. `["done", "md:flex"]`.
