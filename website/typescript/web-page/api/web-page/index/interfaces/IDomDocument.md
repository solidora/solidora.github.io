[@solidora/web-page](../../index.md) / [index](../index.md) / IDomDocument

# Interface: IDomDocument

The document of a page: its body, and what makes and finds elements.

## Extends

- [`IDomEventTarget`](IDomEventTarget.md)

## Properties

### activeElement

> `readonly` **activeElement**: [`IDomElement`](IDomElement.md) \| `null`

The element with the focus, or the body when there is none.

***

### body

> `readonly` **body**: [`IDomElement`](IDomElement.md) \| `null`

`null` while the browser is still reading what comes before the body.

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

### createElement()

> **createElement**(`name`): [`IDomElement`](IDomElement.md)

#### Parameters

##### name

`string`

#### Returns

[`IDomElement`](IDomElement.md)

***

### getElementById()

> **getElementById**(`id`): [`IDomElement`](IDomElement.md) \| `null`

#### Parameters

##### id

`string`

#### Returns

[`IDomElement`](IDomElement.md) \| `null`

***

### getElementsByTagName()

> **getElementsByTagName**(`name`): `ArrayLike`\<[`IDomElement`](IDomElement.md)\>

#### Parameters

##### name

`string`

#### Returns

`ArrayLike`\<[`IDomElement`](IDomElement.md)\>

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
