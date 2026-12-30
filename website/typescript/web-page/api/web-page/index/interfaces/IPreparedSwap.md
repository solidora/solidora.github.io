[@solidora/web-page](../../index.md) / [index](../index.md) / IPreparedSwap

# Interface: IPreparedSwap\<TElement\>

A new version of an element, ready to be shown.

## Type Parameters

### TElement

`TElement`

## Methods

### \[dispose\]()

> **\[dispose\]**(): `void`

#### Returns

`void`

***

### dispose()

> **dispose**(): `void`

Forgets the new version. After `swap()`, this does nothing.

#### Returns

`void`

***

### swap()

> **swap**(): `TElement`

Replaces the old version by the new one, which this gives.

#### Returns

`TElement`

#### Throws

If this was already done or disposed of, or the old one isn't on the page.
