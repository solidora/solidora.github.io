[@solidora/web-page](../../index.md) / [index](../index.md) / IPointerEventReceiver

# Interface: IPointerEventReceiver\<TElement, TElements, TListener\>

Listens to the pointer. With a selector, `handler` is called for the elements inside that it
finds, even those that come later: `list.onClick("button", ({ element }) => ...)`. Each method
throws a `TypeError` for a wrong argument.

## Extended by

- [`IElementEventReceiver`](IElementEventReceiver.md)
- [`IPageEventReceiver`](IPageEventReceiver.md)

## Type Parameters

### TElement

`TElement` = `Listened`

### TElements

`TElements` *extends* [`ElementMap`](../type-aliases/ElementMap.md) = [`SelectableElements`](SelectableElements.md)

### TListener

`TListener` = [`IEventListener`](IEventListener.md)

## Methods

### onClick()

#### Call Signature

> **onClick**(`handler`): `TListener`

Calls `handler` for each click of the primary button. Disabled controls have none.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

`TListener`

#### Call Signature

> **onClick**\<`S`\>(`selector`, `handler`): `TListener`

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

###### handler

(`event`) => `void`

##### Returns

`TListener`

***

### onPointerDown()

#### Call Signature

> **onPointerDown**(`handler`): `TListener`

Calls `handler` for each button that goes down.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

`TListener`

#### Call Signature

> **onPointerDown**\<`S`\>(`selector`, `handler`): `TListener`

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

###### handler

(`event`) => `void`

##### Returns

`TListener`

***

### onPointerMove()

#### Call Signature

> **onPointerMove**(`handler`): `TListener`

Calls `handler` for each move of the pointer.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

`TListener`

#### Call Signature

> **onPointerMove**\<`S`\>(`selector`, `handler`): `TListener`

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

###### handler

(`event`) => `void`

##### Returns

`TListener`

***

### onPointerUp()

#### Call Signature

> **onPointerUp**(`handler`): `TListener`

Calls `handler` for each button that goes up.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

`TListener`

#### Call Signature

> **onPointerUp**\<`S`\>(`selector`, `handler`): `TListener`

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

###### handler

(`event`) => `void`

##### Returns

`TListener`
