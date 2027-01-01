[@solidora/web-page](../../index.md) / [index](../index.md) / IDomStyle

# Interface: IDomStyle

The styles of an element itself.

## Properties

### cssText

> **cssText**: `string`

All of them.

## Methods

### getPropertyValue()

> **getPropertyValue**(`name`): `string`

The value of a style, without its priority: `""` when it has none.

#### Parameters

##### name

`string`

#### Returns

`string`

***

### removeProperty()

> **removeProperty**(`name`): `void`

#### Parameters

##### name

`string`

#### Returns

`void`

***

### setProperty()

> **setProperty**(`name`, `value`, `priority?`): `void`

#### Parameters

##### name

`string`

##### value

`string`

##### priority?

`string`

#### Returns

`void`
