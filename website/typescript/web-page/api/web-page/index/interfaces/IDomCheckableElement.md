[@solidora/web-page](../../index.md) / [index](../index.md) / IDomCheckableElement

# Interface: IDomCheckableElement

A checkbox, or a radio button.

## Extends

- [`IDomValueElement`](IDomValueElement.md)

## Properties

### checked

> **checked**: `boolean`

***

### children

> `readonly` **children**: `ArrayLike`\<[`IDomElement`](IDomElement.md)\>

The elements that are directly inside.

#### Inherited from

[`IDomValueElement`](IDomValueElement.md).[`children`](IDomValueElement.md#children)

***

### isConnected

> `readonly` **isConnected**: `boolean`

Whether it is on a page.

#### Inherited from

[`IDomValueElement`](IDomValueElement.md).[`isConnected`](IDomValueElement.md#isconnected)

***

### localName

> `readonly` **localName**: `string`

#### Inherited from

[`IDomValueElement`](IDomValueElement.md).[`localName`](IDomValueElement.md#localname)

***

### namespaceURI

> `readonly` **namespaceURI**: `string` \| `null`

#### Inherited from

[`IDomValueElement`](IDomValueElement.md).[`namespaceURI`](IDomValueElement.md#namespaceuri)

***

### parentElement

> `readonly` **parentElement**: [`IDomElement`](IDomElement.md) \| `null`

#### Inherited from

[`IDomValueElement`](IDomValueElement.md).[`parentElement`](IDomValueElement.md#parentelement)

***

### style

> `readonly` **style**: [`IDomStyle`](IDomStyle.md)

#### Inherited from

[`IDomValueElement`](IDomValueElement.md).[`style`](IDomValueElement.md#style)

***

### textContent

> `readonly` **textContent**: `string` \| `null`

#### Inherited from

[`IDomValueElement`](IDomValueElement.md).[`textContent`](IDomValueElement.md#textcontent)

***

### value

> **value**: `string`

#### Inherited from

[`IDomValueElement`](IDomValueElement.md).[`value`](IDomValueElement.md#value)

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

[`IDomValueElement`](IDomValueElement.md).[`addEventListener`](IDomValueElement.md#addeventlistener)

***

### after()

> **after**(...`content`): `void`

#### Parameters

##### content

...readonly [`DomContent`](../type-aliases/DomContent.md)[]

#### Returns

`void`

#### Inherited from

[`IDomValueElement`](IDomValueElement.md).[`after`](IDomValueElement.md#after)

***

### append()

> **append**(...`content`): `void`

#### Parameters

##### content

...readonly [`DomContent`](../type-aliases/DomContent.md)[]

#### Returns

`void`

#### Inherited from

[`IDomValueElement`](IDomValueElement.md).[`append`](IDomValueElement.md#append)

***

### before()

> **before**(...`content`): `void`

#### Parameters

##### content

...readonly [`DomContent`](../type-aliases/DomContent.md)[]

#### Returns

`void`

#### Inherited from

[`IDomValueElement`](IDomValueElement.md).[`before`](IDomValueElement.md#before)

***

### blur()

> **blur**(): `void`

#### Returns

`void`

#### Inherited from

[`IDomValueElement`](IDomValueElement.md).[`blur`](IDomValueElement.md#blur)

***

### cloneNode()

> **cloneNode**(): [`IDomElement`](IDomElement.md)

A new element with the same attributes, and nothing inside.

#### Returns

[`IDomElement`](IDomElement.md)

#### Inherited from

[`IDomValueElement`](IDomValueElement.md).[`cloneNode`](IDomValueElement.md#clonenode)

***

### focus()

> **focus**(): `void`

#### Returns

`void`

#### Inherited from

[`IDomValueElement`](IDomValueElement.md).[`focus`](IDomValueElement.md#focus)

***

### getAttribute()

> **getAttribute**(`name`): `string` \| `null`

#### Parameters

##### name

`string`

#### Returns

`string` \| `null`

#### Inherited from

[`IDomValueElement`](IDomValueElement.md).[`getAttribute`](IDomValueElement.md#getattribute)

***

### getAttributeNames()

> **getAttributeNames**(): `Iterable`\<`string`\>

#### Returns

`Iterable`\<`string`\>

#### Inherited from

[`IDomValueElement`](IDomValueElement.md).[`getAttributeNames`](IDomValueElement.md#getattributenames)

***

### getElementsByTagName()

> **getElementsByTagName**(`name`): `ArrayLike`\<[`IDomElement`](IDomElement.md)\>

#### Parameters

##### name

`string`

#### Returns

`ArrayLike`\<[`IDomElement`](IDomElement.md)\>

#### Inherited from

[`IDomValueElement`](IDomValueElement.md).[`getElementsByTagName`](IDomValueElement.md#getelementsbytagname)

***

### prepend()

> **prepend**(...`content`): `void`

#### Parameters

##### content

...readonly [`DomContent`](../type-aliases/DomContent.md)[]

#### Returns

`void`

#### Inherited from

[`IDomValueElement`](IDomValueElement.md).[`prepend`](IDomValueElement.md#prepend)

***

### remove()

> **remove**(): `void`

#### Returns

`void`

#### Inherited from

[`IDomValueElement`](IDomValueElement.md).[`remove`](IDomValueElement.md#remove)

***

### removeAttribute()

> **removeAttribute**(`name`): `void`

#### Parameters

##### name

`string`

#### Returns

`void`

#### Inherited from

[`IDomValueElement`](IDomValueElement.md).[`removeAttribute`](IDomValueElement.md#removeattribute)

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

[`IDomValueElement`](IDomValueElement.md).[`removeEventListener`](IDomValueElement.md#removeeventlistener)

***

### replaceChildren()

> **replaceChildren**(...`content`): `void`

#### Parameters

##### content

...readonly [`DomContent`](../type-aliases/DomContent.md)[]

#### Returns

`void`

#### Inherited from

[`IDomValueElement`](IDomValueElement.md).[`replaceChildren`](IDomValueElement.md#replacechildren)

***

### replaceWith()

> **replaceWith**(`other`): `void`

#### Parameters

##### other

[`IDomElement`](IDomElement.md)

#### Returns

`void`

#### Inherited from

[`IDomValueElement`](IDomValueElement.md).[`replaceWith`](IDomValueElement.md#replacewith)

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

[`IDomValueElement`](IDomValueElement.md).[`setAttribute`](IDomValueElement.md#setattribute)
