[@solidora/web-page](../../index.md) / [index](../index.md) / IElementCreator

# Interface: IElementCreator

Creates elements.

## Extended by

- [`IWebPageProvider`](IWebPageProvider.md)

## Properties

### createElement

> `readonly` **createElement**: \<`K`\>(`kind`) => [`SelectableElements`](SelectableElements.md)\[`K`\]

A new element, which is not on the page until it is appended, e.g. `createElement("li")` or
`createElement("input[type='number']")`.

#### Type Parameters

##### K

`K` *extends* [`TypedInput`](../type-aliases/TypedInput.md)\<`"number"` \| `"search"` \| `"time"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"` \| `"button"`\> \| [`CreatableElementKind`](../type-aliases/CreatableElementKind.md)

#### Parameters

##### kind

`K`

#### Returns

[`SelectableElements`](SelectableElements.md)\[`K`\]

#### Throws

If `kind` is unknown, or is "body".
