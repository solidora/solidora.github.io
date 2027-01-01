[@solidora/web-page](../../index.md) / [index](../index.md) / IValueEventReceiver

# Interface: IValueEventReceiver\<TElement, TElements, TListener\>

Listens to what the user changes: what the code changes has no event. With a selector, `handler`
is called for the elements inside that it finds, even those that come later. Each method throws a
`TypeError` for a wrong argument.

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

### onValueChanged()

#### Call Signature

> **onValueChanged**(`handler`): `TListener`

Calls `handler` once a change is done: for a text field, on Enter or when it loses the focus.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

`TListener`

#### Call Signature

> **onValueChanged**\<`S`\>(`selector`, `handler`): `TListener`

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

### onValueChanging()

#### Call Signature

> **onValueChanging**(`handler`): `TListener`

Calls `handler` for each change, e.g. each character.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

`TListener`

#### Call Signature

> **onValueChanging**\<`S`\>(`selector`, `handler`): `TListener`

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
