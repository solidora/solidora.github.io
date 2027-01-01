[@solidora/web-page](../../index.md) / [index](../index.md) / IContent

# Interface: IContent\<TElements\>

What an element contains. The index of an element counts the other elements, but not the texts.
The methods that add throw a `TypeError` for what can't be added: the body, an element of another
page, or one that contains this element. Nothing has then moved.

## Type Parameters

### TElements

`TElements` *extends* [`ElementMap`](../type-aliases/ElementMap.md) = [`SelectableElements`](SelectableElements.md)

## Properties

### text

> **text**: `string`

All the text inside, that of the elements included. Setting it replaces everything.

## Methods

### add()

#### Call Signature

> **add**\<`K`\>(`kind`, `configure?`): `TElements`\[[`NewElementKey`](../type-aliases/NewElementKey.md)\<`K`\>\]

Adds a new element at the end, and gives it, e.g.
`add("li", { class: "task" }, (task) => task.withText("Buy bread"))`. Both the attributes and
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

#### Call Signature

> **add**\<`K`\>(`kind`, `attributes`, `configure?`): `TElements`\[[`NewElementKey`](../type-aliases/NewElementKey.md)\<`K`\>\]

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

> **add**(`content`): `void`

Adds at the end a list of new elements, of elements of this page, which move, and of texts.

##### Parameters

###### content

readonly [`ElementContent`](../type-aliases/ElementContent.md)[]

##### Returns

`void`

***

### addAt()

#### Call Signature

> **addAt**\<`K`\>(`place`, `kind`, `configure?`): `TElements`\[[`NewElementKey`](../type-aliases/NewElementKey.md)\<`K`\>\]

The same, at the start, at the end, or at an index: 0 is before the first element.

##### Type Parameters

###### K

`K` *extends* [`NewElementKind`](../type-aliases/NewElementKind.md)

##### Parameters

###### place

[`ContentPlace`](../type-aliases/ContentPlace.md)

###### kind

`K`

###### configure?

(`element`) => `void`

##### Returns

`TElements`\[[`NewElementKey`](../type-aliases/NewElementKey.md)\<`K`\>\]

##### Throws

If there are fewer elements than the index.

#### Call Signature

> **addAt**\<`K`\>(`place`, `kind`, `attributes`, `configure?`): `TElements`\[[`NewElementKey`](../type-aliases/NewElementKey.md)\<`K`\>\]

##### Type Parameters

###### K

`K` *extends* [`NewElementKind`](../type-aliases/NewElementKind.md)

##### Parameters

###### place

[`ContentPlace`](../type-aliases/ContentPlace.md)

###### kind

`K`

###### attributes

[`ElementAttributes`](../type-aliases/ElementAttributes.md)\<`K`\> \| `undefined`

###### configure?

(`element`) => `void`

##### Returns

`TElements`\[[`NewElementKey`](../type-aliases/NewElementKey.md)\<`K`\>\]

#### Call Signature

> **addAt**(`place`, `content`): `void`

##### Parameters

###### place

[`ContentPlace`](../type-aliases/ContentPlace.md)

###### content

readonly [`ElementContent`](../type-aliases/ElementContent.md)[]

##### Returns

`void`

***

### addText()

> **addText**(`text`): `void`

Adds a text at the end.

#### Parameters

##### text

`string`

#### Returns

`void`

***

### clear()

> **clear**(): `void`

Removes everything.

#### Returns

`void`

***

### getAll()

> **getAll**(): readonly `TElements`\[`"any"`\][]

The elements that are directly inside, in page order.

#### Returns

readonly `TElements`\[`"any"`\][]

***

### replaceWith()

> **replaceWith**(`content`): `void`

Replaces everything by a list, as `add` takes it. Elements that are in both stay the same.

#### Parameters

##### content

readonly [`ElementContent`](../type-aliases/ElementContent.md)[]

#### Returns

`void`
