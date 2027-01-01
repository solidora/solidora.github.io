[@solidora/web-page](../../index.md) / [index](../index.md) / IContentBuilder

# Interface: IContentBuilder

Adds to a new element, or to the body at first, what it contains, in order.

## Methods

### with()

#### Call Signature

> **with**\<`K`\>(`kind`, `configure?`): `this`

Adds an element, e.g. `with("button", { type: "button" }, (remove) => remove.withText("Remove"))`.
Both the attributes and the function are optional.

##### Type Parameters

###### K

`K` *extends* [`NewElementKind`](../type-aliases/NewElementKind.md)

##### Parameters

###### kind

`K`

###### configure?

(`element`) => `void`

##### Returns

`this`

##### Throws

If any of it is wrong.

#### Call Signature

> **with**\<`K`\>(`kind`, `attributes`, `configure?`): `this`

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

`this`

#### Call Signature

> **with**(`content`): `this`

Adds a list of new elements, of elements of this page, which move, and of texts.

##### Parameters

###### content

readonly [`ElementContent`](../type-aliases/ElementContent.md)[]

##### Returns

`this`

***

### withText()

> **withText**(`text`): `this`

Adds a text, after what is already there.

#### Parameters

##### text

`string`

#### Returns

`this`
