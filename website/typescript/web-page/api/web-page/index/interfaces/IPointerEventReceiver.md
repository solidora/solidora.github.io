[@solidora/web-page](../../index.md) / [index](../index.md) / IPointerEventReceiver

# Interface: IPointerEventReceiver

Listens to the pointer. Each method throws a `TypeError` if `handler` is not a function.

## Extended by

- [`IPageEventReceiver`](IPageEventReceiver.md)

## Methods

### onClick()

> **onClick**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` for each click of the main button. Disabled controls have none.

#### Parameters

##### handler

(`event`) => `void`

#### Returns

[`IEventListener`](IEventListener.md)

***

### onPointerDown()

> **onPointerDown**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` for each button that goes down.

#### Parameters

##### handler

(`event`) => `void`

#### Returns

[`IEventListener`](IEventListener.md)

***

### onPointerMove()

> **onPointerMove**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` for each move of the pointer.

#### Parameters

##### handler

(`event`) => `void`

#### Returns

[`IEventListener`](IEventListener.md)

***

### onPointerUp()

> **onPointerUp**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` for each button that goes up.

#### Parameters

##### handler

(`event`) => `void`

#### Returns

[`IEventListener`](IEventListener.md)
