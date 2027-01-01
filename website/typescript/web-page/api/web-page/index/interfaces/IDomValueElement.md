[@solidora/web-page](../../index.md) / [index](../index.md) / IDomValueElement

# Interface: IDomValueElement

An element with a value: a field, a list, an option or a radio button.

## Extends

- [`IDomElement`](IDomElement.md)

## Extended by

- [`IDomCheckableElement`](IDomCheckableElement.md)

## Properties

### children

> `readonly` **children**: `ArrayLike`\<[`IDomElement`](IDomElement.md)\>

The elements that are directly inside.

#### Inherited from

[`IDomElement`](IDomElement.md).[`children`](IDomElement.md#children)

***

### isConnected

> `readonly` **isConnected**: `boolean`

Whether it is on a page.

#### Inherited from

[`IDomElement`](IDomElement.md).[`isConnected`](IDomElement.md#isconnected)

***

### localName

> `readonly` **localName**: `string`

#### Inherited from

[`IDomElement`](IDomElement.md).[`localName`](IDomElement.md#localname)

***

### namespaceURI

> `readonly` **namespaceURI**: `string` \| `null`

#### Inherited from

[`IDomElement`](IDomElement.md).[`namespaceURI`](IDomElement.md#namespaceuri)

***

### parentElement

> `readonly` **parentElement**: [`IDomElement`](IDomElement.md) \| `null`

#### Inherited from

[`IDomElement`](IDomElement.md).[`parentElement`](IDomElement.md#parentelement)

***

### style

> `readonly` **style**: [`IDomStyle`](IDomStyle.md)

#### Inherited from

[`IDomElement`](IDomElement.md).[`style`](IDomElement.md#style)

***

### textContent

> `readonly` **textContent**: `string` \| `null`

#### Inherited from

[`IDomElement`](IDomElement.md).[`textContent`](IDomElement.md#textcontent)

***

### value

> **value**: `string`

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

[`IDomElement`](IDomElement.md).[`addEventListener`](IDomElement.md#addeventlistener)

***

### after()

> **after**(...`content`): `void`

#### Parameters

##### content

...readonly [`DomContent`](../type-aliases/DomContent.md)[]

#### Returns

`void`

#### Inherited from

[`IDomElement`](IDomElement.md).[`after`](IDomElement.md#after)

***

### append()

> **append**(...`content`): `void`

#### Parameters

##### content

...readonly [`DomContent`](../type-aliases/DomContent.md)[]

#### Returns

`void`

#### Inherited from

[`IDomElement`](IDomElement.md).[`append`](IDomElement.md#append)

***

### before()

> **before**(...`content`): `void`

#### Parameters

##### content

...readonly [`DomContent`](../type-aliases/DomContent.md)[]

#### Returns

`void`

#### Inherited from

[`IDomElement`](IDomElement.md).[`before`](IDomElement.md#before)

***

### blur()

> **blur**(): `void`

#### Returns

`void`

#### Inherited from

[`IDomElement`](IDomElement.md).[`blur`](IDomElement.md#blur)

***

### cloneNode()

> **cloneNode**(): [`IDomElement`](IDomElement.md)

A new element with the same attributes, and nothing inside.

#### Returns

[`IDomElement`](IDomElement.md)

#### Inherited from

[`IDomElement`](IDomElement.md).[`cloneNode`](IDomElement.md#clonenode)

***

### focus()

> **focus**(): `void`

#### Returns

`void`

#### Inherited from

[`IDomElement`](IDomElement.md).[`focus`](IDomElement.md#focus)

***

### getAttribute()

> **getAttribute**(`name`): `string` \| `null`

#### Parameters

##### name

`string`

#### Returns

`string` \| `null`

#### Inherited from

[`IDomElement`](IDomElement.md).[`getAttribute`](IDomElement.md#getattribute)

***

### getAttributeNames()

> **getAttributeNames**(): `Iterable`\<`string`\>

#### Returns

`Iterable`\<`string`\>

#### Inherited from

[`IDomElement`](IDomElement.md).[`getAttributeNames`](IDomElement.md#getattributenames)

***

### getElementsByTagName()

> **getElementsByTagName**(`name`): `ArrayLike`\<[`IDomElement`](IDomElement.md)\>

#### Parameters

##### name

`string`

#### Returns

`ArrayLike`\<[`IDomElement`](IDomElement.md)\>

#### Inherited from

[`IDomElement`](IDomElement.md).[`getElementsByTagName`](IDomElement.md#getelementsbytagname)

***

### prepend()

> **prepend**(...`content`): `void`

#### Parameters

##### content

...readonly [`DomContent`](../type-aliases/DomContent.md)[]

#### Returns

`void`

#### Inherited from

[`IDomElement`](IDomElement.md).[`prepend`](IDomElement.md#prepend)

***

### remove()

> **remove**(): `void`

#### Returns

`void`

#### Inherited from

[`IDomElement`](IDomElement.md).[`remove`](IDomElement.md#remove)

***

### removeAttribute()

> **removeAttribute**(`name`): `void`

#### Parameters

##### name

`string`

#### Returns

`void`

#### Inherited from

[`IDomElement`](IDomElement.md).[`removeAttribute`](IDomElement.md#removeattribute)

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

[`IDomElement`](IDomElement.md).[`removeEventListener`](IDomElement.md#removeeventlistener)

***

### replaceChildren()

> **replaceChildren**(...`content`): `void`

#### Parameters

##### content

...readonly [`DomContent`](../type-aliases/DomContent.md)[]

#### Returns

`void`

#### Inherited from

[`IDomElement`](IDomElement.md).[`replaceChildren`](IDomElement.md#replacechildren)

***

### replaceWith()

> **replaceWith**(`other`): `void`

#### Parameters

##### other

[`IDomElement`](IDomElement.md)

#### Returns

`void`

#### Inherited from

[`IDomElement`](IDomElement.md).[`replaceWith`](IDomElement.md#replacewith)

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

#### Inherited from

[`IDomElement`](IDomElement.md).[`setAttribute`](IDomElement.md#setattribute)
