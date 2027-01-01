[@solidora/web-page](../../index.md) / [index](../index.md) / IPageEvent

# Interface: IPageEvent\<TElement\>

What every event has. It goes from its element to the parents, then to the page. `TElement` is the
element that listened.

## Extended by

- [`IKeyEvent`](IKeyEvent.md)
- [`IOpenEvent`](IOpenEvent.md)
- [`IPointerEvent`](IPointerEvent.md)
- [`IValueEvent`](IValueEvent.md)

## Type Parameters

### TElement

`TElement` = `Listened`

## Properties

### element

> `readonly` **element**: `TElement`

The element that listened, or the one that its selector found. The page itself isn't one: its
events only have it with a selector.

***

### skipBrowserAction

> `readonly` **skipBrowserAction**: () => `void`

Skips what the browser does by itself, such as saving the page on Control+S.

#### Returns

`void`

***

### stop

> `readonly` **stop**: () => `void`

Stops the event here: the parents and the page don't get it.

#### Returns

`void`

***

### target

> `readonly` **target**: [`AnyElement`](../type-aliases/AnyElement.md)

The element it happened on, which may be inside of `element`. For what isn't one of our kinds,
such as an SVG icon in a button, the nearest parent that is.
