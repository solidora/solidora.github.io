[@solidora/web-page](../../index.md) / [index](../index.md) / IInsideFilter

# Interface: IInsideFilter

What the elements inside must have, and where to look.

## Extends

- [`IElementFilter`](IElementFilter.md)
- [`IInsideOptions`](IInsideOptions.md)

## Properties

### attributes?

> `readonly` `optional` **attributes?**: `Readonly`\<`Record`\<`string`, `string` \| `true`\>\>

The value of each attribute, or `true` for any value, e.g. `{ title: "Help", required: true }`.

#### Inherited from

[`IElementFilter`](IElementFilter.md).[`attributes`](IElementFilter.md#attributes)

***

### classes?

> `readonly` `optional` **classes?**: readonly `string`[]

Any class, even one that a selector can't have, e.g. `["done", "md:flex"]`.

#### Inherited from

[`IElementFilter`](IElementFilter.md).[`classes`](IElementFilter.md#classes)

***

### level?

> `readonly` `optional` **level?**: [`InsideLevel`](../type-aliases/InsideLevel.md)

`"children"` is for what is directly inside only. Default: `"descendants"`.

#### Inherited from

[`IInsideOptions`](IInsideOptions.md).[`level`](IInsideOptions.md#level)
