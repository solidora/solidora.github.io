[@solidora/web-page](../../index.md) / [deterministic](../index.md) / IPointerOptions

# Interface: IPointerOptions

How the actor moves the pointer or clicks.

## Properties

### modifiers?

> `readonly` `optional` **modifiers?**: `Partial`\<[`IModifiers`](../../index/interfaces/IModifiers.md)\>

The keys that the actor holds, e.g. `{ shift: true }`. Default: none.

***

### position?

> `readonly` `optional` **position?**: `Partial`\<[`IPosition`](../../index/interfaces/IPosition.md)\>

Where, in pixels. Default: where the pointer already is.
