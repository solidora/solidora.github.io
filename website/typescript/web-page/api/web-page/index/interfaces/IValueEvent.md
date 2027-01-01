[@solidora/web-page](../../index.md) / [index](../index.md) / IValueEvent

# Interface: IValueEvent\<TElement\>

A field that the user changes.

## Extends

- [`IPageEvent`](IPageEvent.md)\<`TElement`\>

## Type Parameters

### TElement

`TElement` = `Listened`

## Properties

### checked

> `readonly` **checked**: `CheckedOf`\<`TElement`\>

Whether a checkbox or a radio button is now checked.

***

### element

> `readonly` **element**: `TElement`

The element that listened, or the one that its selector found. The page itself isn't one: its
events only have it with a selector.

#### Inherited from

[`IPageEvent`](IPageEvent.md).[`element`](IPageEvent.md#element)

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

***

### value

> `readonly` **value**: `ValueOf`\<`TElement`\>

The new value, but for a checkbox or a radio button.
