[@solidora/web-page](../../index.md) / [index](../index.md) / IPagePointerEvent

# Interface: IPagePointerEvent

What the pointer does: a mouse, a finger or a pen.

## Extends

- [`IPageEvent`](IPageEvent.md)
- [`IModifierKeys`](IModifierKeys.md)
- [`IPointerPosition`](IPointerPosition.md)

## Properties

### altKey

> `readonly` **altKey**: `boolean`

#### Inherited from

[`IModifierKeys`](IModifierKeys.md).[`altKey`](IModifierKeys.md#altkey)

***

### button

> `readonly` **button**: `number`

0 is the main button, 1 the middle one, 2 the secondary one, and -1 none, for a move.

***

### clientX

> `readonly` **clientX**: `number`

#### Inherited from

[`IPointerPosition`](IPointerPosition.md).[`clientX`](IPointerPosition.md#clientx)

***

### clientY

> `readonly` **clientY**: `number`

#### Inherited from

[`IPointerPosition`](IPointerPosition.md).[`clientY`](IPointerPosition.md#clienty)

***

### ctrlKey

> `readonly` **ctrlKey**: `boolean`

#### Inherited from

[`IModifierKeys`](IModifierKeys.md).[`ctrlKey`](IModifierKeys.md#ctrlkey)

***

### metaKey

> `readonly` **metaKey**: `boolean`

Command on a Mac, or the Windows key.

#### Inherited from

[`IModifierKeys`](IModifierKeys.md).[`metaKey`](IModifierKeys.md#metakey)

***

### preventDefault

> `readonly` **preventDefault**: () => `void`

Stops what the browser does by itself, such as saving the page on Control+S.

#### Returns

`void`

#### Inherited from

[`IPageEvent`](IPageEvent.md).[`preventDefault`](IPageEvent.md#preventdefault)

***

### shiftKey

> `readonly` **shiftKey**: `boolean`

#### Inherited from

[`IModifierKeys`](IModifierKeys.md).[`shiftKey`](IModifierKeys.md#shiftkey)

***

### stopPropagation

> `readonly` **stopPropagation**: () => `void`

Stops the event from reaching the parents and the page.

#### Returns

`void`

#### Inherited from

[`IPageEvent`](IPageEvent.md).[`stopPropagation`](IPageEvent.md#stoppropagation)

***

### target

> `readonly` **target**: [`AnyElement`](../type-aliases/AnyElement.md)

The element it happened on. For what isn't one of our kinds, such as an SVG icon in a button,
the nearest parent that is.

#### Inherited from

[`IPageEvent`](IPageEvent.md).[`target`](IPageEvent.md#target)
