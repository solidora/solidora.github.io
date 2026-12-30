[@solidora/web-page](../../index.md) / [index](../index.md) / IClassList

# Interface: IClassList

The classes of an element. Each method throws a `TypeError` for a class with a space.

## Properties

### add

> `readonly` **add**: (...`names`) => `void`

#### Parameters

##### names

...readonly `string`[]

#### Returns

`void`

***

### contains

> `readonly` **contains**: (`name`) => `boolean`

#### Parameters

##### name

`string`

#### Returns

`boolean`

***

### remove

> `readonly` **remove**: (...`names`) => `void`

#### Parameters

##### names

...readonly `string`[]

#### Returns

`void`

***

### toggle

> `readonly` **toggle**: (`name`, `force?`) => `boolean`

Adds the class if it is missing, removes it otherwise. `force` says which one to do.

#### Parameters

##### name

`string`

##### force?

`boolean`

#### Returns

`boolean`
