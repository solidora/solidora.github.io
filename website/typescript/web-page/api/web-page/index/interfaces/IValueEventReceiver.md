[@solidora/web-page](../../index.md) / [index](../index.md) / IValueEventReceiver

# Interface: IValueEventReceiver

Listens to what the user changes: what the code changes has no event. Each method throws a
`TypeError` if `handler` is not a function.

## Extended by

- [`IPageEventReceiver`](IPageEventReceiver.md)

## Methods

### onChange()

> **onChange**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` once a change is done: for a text field, on Enter or when it loses the focus.

#### Parameters

##### handler

(`event`) => `void`

#### Returns

[`IEventListener`](IEventListener.md)

***

### onInput()

> **onInput**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` for each change, e.g. each character.

#### Parameters

##### handler

(`event`) => `void`

#### Returns

[`IEventListener`](IEventListener.md)
