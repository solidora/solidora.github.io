[@solidora/web-page](../../index.md) / [index](../index.md) / IInsideEventReceiver

# Interface: IInsideEventReceiver\<TElements, TListener\>

Listens to what stays on one element: these events don't go to the parents. So only an element can
listen to its own, but any parent and the page can listen to those of the elements inside that a
selector finds, even those that come later. Each method throws a `TypeError` for a wrong argument.

## Extended by

- [`IOwnEventReceiver`](IOwnEventReceiver.md)
- [`IPageEventReceiver`](IPageEventReceiver.md)

## Type Parameters

### TElements

`TElements` *extends* [`ElementMap`](../type-aliases/ElementMap.md) = [`SelectableElements`](SelectableElements.md)

### TListener

`TListener` = [`IEventListener`](IEventListener.md)

## Methods

### onFocused()

> **onFocused**\<`S`\>(`selector`, `handler`): `TListener`

Calls `handler` when the element gets the focus.

#### Type Parameters

##### S

`S` *extends* `string`

#### Parameters

##### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

##### handler

(`event`) => `void`

#### Returns

`TListener`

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

***

### onPointerEnter()

> **onPointerEnter**\<`S`\>(`selector`, `handler`): `TListener`

Calls `handler` when the pointer comes over the element, or anything inside.

#### Type Parameters

##### S

`S` *extends* `string`

#### Parameters

##### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

##### handler

(`event`) => `void`

#### Returns

`TListener`

***

### onPointerLeave()

> **onPointerLeave**\<`S`\>(`selector`, `handler`): `TListener`

Calls `handler` when the pointer leaves the element, and all that is inside.

#### Type Parameters

##### S

`S` *extends* `string`

#### Parameters

##### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

##### handler

(`event`) => `void`

#### Returns

`TListener`

***

### onUnfocused()

> **onUnfocused**\<`S`\>(`selector`, `handler`): `TListener`

Calls `handler` when the element loses the focus.

#### Type Parameters

##### S

`S` *extends* `string`

#### Parameters

##### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

##### handler

(`event`) => `void`

#### Returns

`TListener`
