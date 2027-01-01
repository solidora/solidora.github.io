[@solidora/web-page](../../index.md) / [index](../index.md) / IDomElement

# Interface: IDomElement

An element.

## Extends

- [`IDomEventTarget`](IDomEventTarget.md)

## Extended by

- [`IDomValueElement`](IDomValueElement.md)

## Properties

### children

> `readonly` **children**: `ArrayLike`\<`IDomElement`\>

The elements that are directly inside.

***

### isConnected

> `readonly` **isConnected**: `boolean`

Whether it is on a page.

***

### localName

> `readonly` **localName**: `string`

***

### namespaceURI

> `readonly` **namespaceURI**: `string` \| `null`

***

### parentElement

> `readonly` **parentElement**: `IDomElement` \| `null`

***

### style

> `readonly` **style**: [`IDomStyle`](IDomStyle.md)

***

### textContent

> `readonly` **textContent**: `string` \| `null`

## Methods

### addEventListener()

> **addEventListener**(`type`, `listener`, `isCapture?`): `void`

With `isCapture`, it also gets the events of what is inside that don't go to the parents.

#### Parameters

##### type

`string`

##### listener

(`event`) => `void`

##### isCapture?

`boolean`

#### Returns

`void`

#### Inherited from

[`IDomEventTarget`](IDomEventTarget.md).[`addEventListener`](IDomEventTarget.md#addeventlistener)

***

### after()

> **after**(...`content`): `void`

#### Parameters

##### content

...readonly [`DomContent`](../type-aliases/DomContent.md)[]

#### Returns

`void`

***

### append()

> **append**(...`content`): `void`

#### Parameters

##### content

...readonly [`DomContent`](../type-aliases/DomContent.md)[]

#### Returns

`void`

***

### before()

> **before**(...`content`): `void`

#### Parameters

##### content

...readonly [`DomContent`](../type-aliases/DomContent.md)[]

#### Returns

`void`

***

### blur()

> **blur**(): `void`

#### Returns

`void`

***

### cloneNode()

> **cloneNode**(): `IDomElement`

A new element with the same attributes, and nothing inside.

#### Returns

`IDomElement`

***

### focus()

> **focus**(): `void`

#### Returns

`void`

***

### getAttribute()

> **getAttribute**(`name`): `string` \| `null`

#### Parameters

##### name

`string`

#### Returns

`string` \| `null`

***

### getAttributeNames()

> **getAttributeNames**(): `Iterable`\<`string`\>

#### Returns

`Iterable`\<`string`\>

***

### getElementsByTagName()

> **getElementsByTagName**(`name`): `ArrayLike`\<`IDomElement`\>

#### Parameters

##### name

`string`

#### Returns

`ArrayLike`\<`IDomElement`\>

***

### prepend()

> **prepend**(...`content`): `void`

#### Parameters

##### content

...readonly [`DomContent`](../type-aliases/DomContent.md)[]

#### Returns

`void`

***

### remove()

> **remove**(): `void`

#### Returns

`void`

***

### removeAttribute()

> **removeAttribute**(`name`): `void`

#### Parameters

##### name

`string`

#### Returns

`void`

***

### removeEventListener()

> **removeEventListener**(`type`, `listener`, `isCapture?`): `void`

#### Parameters

##### type

`string`

##### listener

(`event`) => `void`

##### isCapture?

`boolean`

#### Returns

`void`

#### Inherited from

[`IDomEventTarget`](IDomEventTarget.md).[`removeEventListener`](IDomEventTarget.md#removeeventlistener)

***

### replaceChildren()

> **replaceChildren**(...`content`): `void`

#### Parameters

##### content

...readonly [`DomContent`](../type-aliases/DomContent.md)[]

#### Returns

`void`

***

### replaceWith()

> **replaceWith**(`other`): `void`

#### Parameters

##### other

`IDomElement`

#### Returns

`void`

***

### setAttribute()

> **setAttribute**(`name`, `value`): `void`

#### Parameters

##### name

`string`

##### value

`string`

#### Returns

`void`
