[@solidora/web-page](../../index.md) / [index](../index.md) / IDomEvent

# Interface: IDomEvent

What every event has, and what only some have.

## Properties

### altKey?

> `readonly` `optional` **altKey?**: `boolean`

***

### button?

> `readonly` `optional` **button?**: `number`

***

### clientX?

> `readonly` `optional` **clientX?**: `number`

***

### clientY?

> `readonly` `optional` **clientY?**: `number`

***

### code?

> `readonly` `optional` **code?**: `string`

***

### ctrlKey?

> `readonly` `optional` **ctrlKey?**: `boolean`

***

### defaultPrevented

> `readonly` **defaultPrevented**: `boolean`

Whether a listener called `preventDefault()`.

***

### isComposing?

> `readonly` `optional` **isComposing?**: `boolean`

***

### key?

> `readonly` `optional` **key?**: `string`

***

### metaKey?

> `readonly` `optional` **metaKey?**: `boolean`

***

### repeat?

> `readonly` `optional` **repeat?**: `boolean`

***

### shiftKey?

> `readonly` `optional` **shiftKey?**: `boolean`

***

### target

> `readonly` **target**: `unknown`

***

### type

> `readonly` **type**: `string`

## Methods

### getModifierState()?

> `optional` **getModifierState**(`key`): `boolean`

#### Parameters

##### key

`string`

#### Returns

`boolean`

***

### preventDefault()

> **preventDefault**(): `void`

#### Returns

`void`

***

### stopPropagation()

> **stopPropagation**(): `void`

#### Returns

`void`
