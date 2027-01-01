[@solidora/web-page](../../index.md) / [index](../index.md) / IPointerEvent

# Interface: IPointerEvent\<TElement\>

What the pointer does: a mouse, a finger or a pen.

## Extends

- [`IPageEvent`](IPageEvent.md)\<`TElement`\>

## Type Parameters

### TElement

`TElement` = `Listened`

## Properties

### button

> `readonly` **button**: [`PointerButton`](../type-aliases/PointerButton.md) \| `undefined`

The button that this is about, or `undefined` when there is none, as for a move.

***

### buttonNumber

> `readonly` **buttonNumber**: `number` \| `undefined`

The number of this button, for the `"extra"` ones: 4 or more. The others are 1 for `"primary"`,
2 for `"middle"` and 3 for `"secondary"`, but their names are safer: a system may count them in
another order.

***

### element

> `readonly` **element**: `TElement`

The element that listened, or the one that its selector found. The page itself isn't one: its
events only have it with a selector.

#### Inherited from

[`IPageEvent`](IPageEvent.md).[`element`](IPageEvent.md#element)

***

### modifiers

> `readonly` **modifiers**: [`IModifiers`](IModifiers.md)

***

### position

> `readonly` **position**: [`IPosition`](IPosition.md)

***

### skipBrowserAction

> `readonly` **skipBrowserAction**: () => `void`

Skips what the browser does by itself, such as saving the page on Control+S.

#### Returns

`void`

#### Inherited from

[`IPageEvent`](IPageEvent.md).[`skipBrowserAction`](IPageEvent.md#skipbrowseraction)

***

### stop

> `readonly` **stop**: () => `void`

Stops the event here: the parents and the page don't get it.

#### Returns

`void`

#### Inherited from

[`IPageEvent`](IPageEvent.md).[`stop`](IPageEvent.md#stop)

***

### target

> `readonly` **target**: [`AnyElement`](../type-aliases/AnyElement.md)

The element it happened on, which may be inside of `element`. For what isn't one of our kinds,
such as an SVG icon in a button, the nearest parent that is.

#### Inherited from

[`IPageEvent`](IPageEvent.md).[`target`](IPageEvent.md#target)
