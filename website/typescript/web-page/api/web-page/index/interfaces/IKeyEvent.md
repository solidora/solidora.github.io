[@solidora/web-page](../../index.md) / [index](../index.md) / IKeyEvent

# Interface: IKeyEvent

A key that goes down or up.

## Extends

- [`IPageEvent`](IPageEvent.md)
- [`IModifierKeys`](IModifierKeys.md)

## Properties

### altKey

> `readonly` **altKey**: `boolean`

#### Inherited from

[`IModifierKeys`](IModifierKeys.md).[`altKey`](IModifierKeys.md#altkey)

***

### ctrlKey

> `readonly` **ctrlKey**: `boolean`

#### Inherited from

[`IModifierKeys`](IModifierKeys.md).[`ctrlKey`](IModifierKeys.md#ctrlkey)

***

### key

> `readonly` **key**: `string`

What the key gives, e.g. `"s"`, `"S"`, `"?"` or `"Enter"`.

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

### repeat

> `readonly` **repeat**: `boolean`

Whether the event comes from the key being held down.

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
