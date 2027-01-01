[@solidora/web-page](../../index.md) / [index](../index.md) / IElementSource

# Interface: IElementSource\<TElements\>

Finds and creates elements.

## Extended by

- [`IWebPageProvider`](IWebPageProvider.md)

## Type Parameters

### TElements

`TElements` *extends* [`ElementMap`](../type-aliases/ElementMap.md) = [`SelectableElements`](SelectableElements.md)

## Methods

### create()

#### Call Signature

> **create**\<`K`\>(`kind`, `configure?`): `TElements`\[[`NewElementKey`](../type-aliases/NewElementKey.md)\<`K`\>\]

A new element, which is not on the page until it is added, e.g.
`create("li", { class: "task" }, (task) => task.withText("Buy bread"))`. Both the attributes and
the function are optional.

##### Type Parameters

###### K

`K` *extends* [`NewElementKind`](../type-aliases/NewElementKind.md)

##### Parameters

###### kind

`K`

###### configure?

(`element`) => `void`

##### Returns

`TElements`\[[`NewElementKey`](../type-aliases/NewElementKey.md)\<`K`\>\]

##### Throws

If any of it is wrong, or `kind` is "body".

#### Call Signature

> **create**\<`K`\>(`kind`, `attributes`, `configure?`): `TElements`\[[`NewElementKey`](../type-aliases/NewElementKey.md)\<`K`\>\]

##### Type Parameters

###### K

`K` *extends* [`NewElementKind`](../type-aliases/NewElementKind.md)

##### Parameters

###### kind

`K`

###### attributes

[`ElementAttributes`](../type-aliases/ElementAttributes.md)\<`K`\> \| `undefined`

###### configure?

(`element`) => `void`

##### Returns

`TElements`\[[`NewElementKey`](../type-aliases/NewElementKey.md)\<`K`\>\]

#### Call Signature

> **create**\<`TDeclaration`\>(`declaration`): `TElements`\[[`NewElementKey`](../type-aliases/NewElementKey.md)\<`TDeclaration`\[`"kind"`\]\>\]

The same, from an object, e.g. `create({ kind: "li", content: ["Buy bread"] })`.

##### Type Parameters

###### TDeclaration

`TDeclaration` *extends* [`ElementDeclaration`](../type-aliases/ElementDeclaration.md)\<[`NewElementKind`](../type-aliases/NewElementKind.md)\>

##### Parameters

###### declaration

`TDeclaration`

##### Returns

`TElements`\[[`NewElementKey`](../type-aliases/NewElementKey.md)\<`TDeclaration`\[`"kind"`\]\>\]

***

### get()

#### Call Signature

> **get**\<`K`\>(`kind`, `by`): `TElements`\[`FoundKey`\<`K`\> & keyof `TElements`\]

The element with this id, e.g. `get("button", { id: "save" })`. It takes any id, even one that a
selector can't have, such as "a.b" or "1".

##### Type Parameters

###### K

`K` *extends* keyof WebPageElements \| [`TypedInput`](../type-aliases/TypedInput.md)\<`"number"` \| `"search"` \| `"time"` \| `"button"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"`\>

##### Parameters

###### kind

`K`

###### by

[`IElementId`](IElementId.md)

##### Returns

`TElements`\[`FoundKey`\<`K`\> & keyof `TElements`\]

##### Throws

If it is missing, or of another kind or type.

##### Throws

If `kind` is unknown, or the id is not a string or is empty.

#### Call Signature

> **get**\<`S`\>(`selector`): `TElements`\[`FoundKey`\<`Extract`\<`LastKindsOf`\<`WithoutValues`\<`S`, `"number"` \| `"search"` \| `"time"` \| `"button"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"`\>\>, keyof WebPageElements \| [`TypedInput`](../type-aliases/TypedInput.md)\<`"number"` \| `"search"` \| `"time"` \| `"button"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"`\>\>\> & keyof `TElements`\]

The element with this kind and id, e.g. `get("button#save")`, or
`get("input#age[type='number']")` for an input.

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementIdSelector`](../type-aliases/ElementIdSelector.md)\<`S`\>

##### Returns

`TElements`\[`FoundKey`\<`Extract`\<`LastKindsOf`\<`WithoutValues`\<`S`, `"number"` \| `"search"` \| `"time"` \| `"button"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"`\>\>, keyof WebPageElements \| [`TypedInput`](../type-aliases/TypedInput.md)\<`"number"` \| `"search"` \| `"time"` \| `"button"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"`\>\>\> & keyof `TElements`\]

##### Throws

If it is missing, or of another kind or type.

##### Throws

If `selector` is not one that `ElementIdSelector` accepts.

***

### getAll()

#### Call Signature

> **getAll**\<`K`\>(`kind`, `filter?`): readonly `TElements`\[`K`\][]

Every element of this kind, in page order, or an empty list. The list doesn't change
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

readonly `TElements`\[`K`\][]

##### Throws

If `kind` is unknown, or `filter` has a wrong class or attribute.

#### Call Signature

> **getAll**\<`S`\>(`selector`): readonly `TElements`\[`Extract`\<`LastKindsOf`\<`WithoutValues`\<`S`, `"number"` \| `"search"` \| `"time"` \| `"button"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"`\>\>, keyof WebPageElements \| [`TypedInput`](../type-aliases/TypedInput.md)\<`"number"` \| `"search"` \| `"time"` \| `"button"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"`\>\>\][]

Every element that a CSS selector finds, in page order, or an empty list, e.g.
`getAll("ul#tasks > li.done")` or `getAll("input[required], textarea")`.

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

##### Returns

readonly `TElements`\[`Extract`\<`LastKindsOf`\<`WithoutValues`\<`S`, `"number"` \| `"search"` \| `"time"` \| `"button"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"`\>\>, keyof WebPageElements \| [`TypedInput`](../type-aliases/TypedInput.md)\<`"number"` \| `"search"` \| `"time"` \| `"button"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"`\>\>\][]

##### Throws

If `selector` is not one that `ElementSelector` accepts.
