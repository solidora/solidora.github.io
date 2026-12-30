[@solidora/web-page](../../index.md) / [index](../index.md) / IElementsGetter

# Interface: IElementsGetter

Finds every element that is the same in some way.

## Extended by

- [`IElement`](IElement.md)
- [`IWebPageProvider`](IWebPageProvider.md)

## Methods

### getElements()

#### Call Signature

> **getElements**\<`K`\>(`kind`, `filter?`): readonly [`WebPageElements`](WebPageElements.md)\[`K`\][]

Every element of this kind inside, in page order, or an empty list. The list doesn't change
afterwards. `filter` keeps only those that have some classes and attributes.

##### Type Parameters

###### K

`K` *extends* keyof [`WebPageElements`](WebPageElements.md)

##### Parameters

###### kind

`K`

###### filter?

[`IElementFilter`](IElementFilter.md)

##### Returns

readonly [`WebPageElements`](WebPageElements.md)\[`K`\][]

##### Throws

If `kind` is unknown, or `filter` has a wrong class or attribute.

#### Call Signature

> **getElements**\<`S`\>(`selector`): readonly [`SelectableElements`](SelectableElements.md)\[`Extract`\<`LastKindsOf`\<`WithoutValues`\<`S`, `"number"` \| `"search"` \| `"time"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"` \| `"button"`\>\>, [`TypedInput`](../type-aliases/TypedInput.md)\<`"number"` \| `"search"` \| `"time"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"` \| `"button"`\> \| keyof WebPageElements\>\][]

Every element inside that a CSS selector finds, in page order, or an empty list, e.g.
`getElements("ul#tasks > li.done")` or `getElements("input[required], textarea")`. As in the
DOM, the first parts of the selector can be outside of this element.

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

##### Returns

readonly [`SelectableElements`](SelectableElements.md)\[`Extract`\<`LastKindsOf`\<`WithoutValues`\<`S`, `"number"` \| `"search"` \| `"time"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"` \| `"button"`\>\>, [`TypedInput`](../type-aliases/TypedInput.md)\<`"number"` \| `"search"` \| `"time"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"` \| `"button"`\> \| keyof WebPageElements\>\][]

##### Throws

If `selector` is not one that `ElementSelector` accepts.
