[@solidora/web-page](../../index.md) / [index](../index.md) / IElementGetter

# Interface: IElementGetter

Finds one element.

## Extended by

- [`IWebPageProvider`](IWebPageProvider.md)

## Properties

### getElement

> `readonly` **getElement**: \{\<`K`\>(`kind`, `by`): [`WebPageElements`](WebPageElements.md)\[`K`\]; \<`S`\>(`selector`): [`SelectableElements`](SelectableElements.md)\[`Extract`\<`LastKindsOf`\<`WithoutValues`\<`S`, `"number"` \| `"search"` \| `"time"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"` \| `"button"`\>\>, [`TypedInput`](../type-aliases/TypedInput.md)\<`"number"` \| `"search"` \| `"time"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"` \| `"button"`\> \| keyof WebPageElements\>\]; \}

#### Call Signature

> \<`K`\>(`kind`, `by`): [`WebPageElements`](WebPageElements.md)\[`K`\]

The element with this id, e.g. `getElement("button", { id: "save" })`.

##### Type Parameters

###### K

`K` *extends* keyof [`WebPageElements`](WebPageElements.md)

##### Parameters

###### kind

`K`

###### by

[`IElementId`](IElementId.md)

##### Returns

[`WebPageElements`](WebPageElements.md)\[`K`\]

##### Throws

If it is missing, or of another kind.

##### Throws

If `kind` is unknown, or the id is not a string or is empty.

#### Call Signature

> \<`S`\>(`selector`): [`SelectableElements`](SelectableElements.md)\[`Extract`\<`LastKindsOf`\<`WithoutValues`\<`S`, `"number"` \| `"search"` \| `"time"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"` \| `"button"`\>\>, [`TypedInput`](../type-aliases/TypedInput.md)\<`"number"` \| `"search"` \| `"time"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"` \| `"button"`\> \| keyof WebPageElements\>\]

The element with this kind and id, e.g. `getElement("button#save")`, or
`getElement("input#age[type='number']")` for an input. An id that CSS can't have as is, such
as "a.b" or "1", needs `{ id: "a.b" }`.

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementIdSelector`](../type-aliases/ElementIdSelector.md)\<`S`\>

##### Returns

[`SelectableElements`](SelectableElements.md)\[`Extract`\<`LastKindsOf`\<`WithoutValues`\<`S`, `"number"` \| `"search"` \| `"time"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"` \| `"button"`\>\>, [`TypedInput`](../type-aliases/TypedInput.md)\<`"number"` \| `"search"` \| `"time"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"` \| `"button"`\> \| keyof WebPageElements\>\]

##### Throws

If it is missing, or of another kind or type.

##### Throws

If `selector` is not one that `ElementIdSelector` accepts.
