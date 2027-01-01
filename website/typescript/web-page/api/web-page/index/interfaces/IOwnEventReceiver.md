[@solidora/web-page](../../index.md) / [index](../index.md) / IOwnEventReceiver

# Interface: IOwnEventReceiver\<TElement, TElements, TListener\>

Listens to the events that stay on one element, and to those of the elements inside.

## Extends

- [`IInsideEventReceiver`](IInsideEventReceiver.md)\<`TElements`, `TListener`\>

## Extended by

- [`IElementEventReceiver`](IElementEventReceiver.md)

## Type Parameters

### TElement

`TElement` = `Listened`

### TElements

`TElements` *extends* [`ElementMap`](../type-aliases/ElementMap.md) = [`SelectableElements`](SelectableElements.md)

### TListener

`TListener` = [`IEventListener`](IEventListener.md)

## Methods

### onFocused()

#### Call Signature

> **onFocused**(`handler`): `TListener`

Calls `handler` when this element gets the focus.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

`TListener`

##### Overrides

[`IInsideEventReceiver`](IInsideEventReceiver.md).[`onFocused`](IInsideEventReceiver.md#onfocused)

#### Call Signature

> **onFocused**\<`S`\>(`selector`, `handler`): `TListener`

Calls `handler` when the element gets the focus.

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

##### Overrides

`IInsideEventReceiver.onFocused`

***

### onOpenChanged()

> **onOpenChanged**\<`S`\>(`selector`, `handler`): `TListener`

Calls `handler` when a "details" opens or closes, whether the user or the code did it. A browser
says it a little later, and once for several changes in a row.

#### Type Parameters

##### S

`S` *extends* `string`

#### Parameters

##### selector

`DetailsSelector`\<`S`\>

##### handler

(`event`) => `void`

#### Returns

`TListener`

#### Inherited from

[`IInsideEventReceiver`](IInsideEventReceiver.md).[`onOpenChanged`](IInsideEventReceiver.md#onopenchanged)

***

### onPointerEnter()

#### Call Signature

> **onPointerEnter**(`handler`): `TListener`

Calls `handler` when the pointer comes over this element, or anything inside.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

`TListener`

##### Overrides

[`IInsideEventReceiver`](IInsideEventReceiver.md).[`onPointerEnter`](IInsideEventReceiver.md#onpointerenter)

#### Call Signature

> **onPointerEnter**\<`S`\>(`selector`, `handler`): `TListener`

Calls `handler` when the pointer comes over the element, or anything inside.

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

##### Overrides

`IInsideEventReceiver.onPointerEnter`

***

### onPointerLeave()

#### Call Signature

> **onPointerLeave**(`handler`): `TListener`

Calls `handler` when the pointer leaves this element, and all that is inside.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

`TListener`

##### Overrides

[`IInsideEventReceiver`](IInsideEventReceiver.md).[`onPointerLeave`](IInsideEventReceiver.md#onpointerleave)

#### Call Signature

> **onPointerLeave**\<`S`\>(`selector`, `handler`): `TListener`

Calls `handler` when the pointer leaves the element, and all that is inside.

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

##### Overrides

`IInsideEventReceiver.onPointerLeave`

***

### onUnfocused()

#### Call Signature

> **onUnfocused**(`handler`): `TListener`

Calls `handler` when this element loses the focus.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

`TListener`

##### Overrides

[`IInsideEventReceiver`](IInsideEventReceiver.md).[`onUnfocused`](IInsideEventReceiver.md#onunfocused)

#### Call Signature

> **onUnfocused**\<`S`\>(`selector`, `handler`): `TListener`

Calls `handler` when the element loses the focus.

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

##### Overrides

`IInsideEventReceiver.onUnfocused`
