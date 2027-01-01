[@solidora/web-page](../../index.md) / [index](../index.md) / IOpenEventReceiver

# Interface: IOpenEventReceiver\<TElement, TElements, TListener\>

Listens to a "details" that opens or closes, itself or inside.

## Extended by

- [`IDetailsElement`](IDetailsElement.md)

## Type Parameters

### TElement

`TElement` = `Listened`

### TElements

`TElements` *extends* [`ElementMap`](../type-aliases/ElementMap.md) = [`SelectableElements`](SelectableElements.md)

### TListener

`TListener` = [`IEventListener`](IEventListener.md)

## Methods

### onOpenChanged()

#### Call Signature

> **onOpenChanged**(`handler`): `TListener`

Calls `handler` when this element opens or closes, whether the user or the code did it. A
browser says it a little later, and once for several changes in a row.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

`TListener`

#### Call Signature

> **onOpenChanged**\<`S`\>(`selector`, `handler`): `TListener`

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

`DetailsSelector`\<`S`\>

###### handler

(`event`) => `void`

##### Returns

`TListener`
