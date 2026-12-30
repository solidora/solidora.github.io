[@solidora/web-page](../../index.md) / [index](../index.md) / IPageEvent

# Interface: IPageEvent

What every event has. It goes from its element to the parents, then to the page.

## Extended by

- [`IKeyEvent`](IKeyEvent.md)
- [`IPagePointerEvent`](IPagePointerEvent.md)

## Properties

### preventDefault

> `readonly` **preventDefault**: () => `void`

Stops what the browser does by itself, such as saving the page on Control+S.

#### Returns

`void`

***

### stopPropagation

> `readonly` **stopPropagation**: () => `void`

Stops the event from reaching the parents and the page.

#### Returns

`void`

***

### target

> `readonly` **target**: [`AnyElement`](../type-aliases/AnyElement.md)

The element it happened on. For what isn't one of our kinds, such as an SVG icon in a button,
the nearest parent that is.
