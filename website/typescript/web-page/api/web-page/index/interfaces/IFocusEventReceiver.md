[@solidora/web-page](../../index.md) / [index](../index.md) / IFocusEventReceiver

# Interface: IFocusEventReceiver

Listens to the focus of one element: these events don't go to the parents. Each method throws a
`TypeError` if `handler` is not a function.

## Extended by

- [`IElement`](IElement.md)

## Methods

### onBlur()

> **onBlur**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` when the element loses the focus.

#### Parameters

##### handler

(`event`) => `void`

#### Returns

[`IEventListener`](IEventListener.md)

***

### onFocus()

> **onFocus**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` when the element gets the focus.

#### Parameters

##### handler

(`event`) => `void`

#### Returns

[`IEventListener`](IEventListener.md)
