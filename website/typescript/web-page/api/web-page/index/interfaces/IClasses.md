[@solidora/web-page](../../index.md) / [index](../index.md) / IClasses

# Interface: IClasses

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

### clear

> `readonly` **clear**: () => `void`

#### Returns

`void`

***

### getAll

> `readonly` **getAll**: () => readonly `string`[]

Each class once, in order.

#### Returns

readonly `string`[]

***

### has

> `readonly` **has**: (`name`) => `boolean`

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

Adds the class if it is missing, removes it otherwise. `force` says which one to do. Gives
whether the element now has it.

#### Parameters

##### name

`string`

##### force?

`boolean`

#### Returns

`boolean`
