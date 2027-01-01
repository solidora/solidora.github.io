[@solidora/web-page](../../index.md) / [index](../index.md) / IDomEventTarget

# Interface: IDomEventTarget

Where events are listened to.

## Extended by

- [`IDomDocument`](IDomDocument.md)
- [`IDomElement`](IDomElement.md)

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
