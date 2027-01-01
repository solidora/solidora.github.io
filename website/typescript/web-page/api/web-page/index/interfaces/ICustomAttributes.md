[@solidora/web-page](../../index.md) / [index](../index.md) / ICustomAttributes

# Interface: ICustomAttributes

The attributes of yours, whose name has a dash, e.g. `attributes.set({ "data-task": 3 })`. Those of
HTML are properties of the element, and those of ARIA are in `aria`.

## Extends

- `INamedValues`\<[`CustomAttributeName`](../type-aliases/CustomAttributeName.md), [`CustomAttributes`](../type-aliases/CustomAttributes.md)\>

## Properties

### clear

> `readonly` **clear**: () => `void`

#### Returns

`void`

#### Inherited from

`INamedValues.clear`

***

### get

> `readonly` **get**: (`name`) => `string`

The value with this name.

#### Parameters

##### name

[`CustomAttributeName`](../type-aliases/CustomAttributeName.md)

#### Returns

`string`

#### Throws

If it is missing: see `getOrNone` and `has`.

#### Inherited from

`INamedValues.get`

***

### getAll

> `readonly` **getAll**: () => `object`

Every value by its name, as `set` takes them.

#### Returns

`object`

#### Inherited from

`INamedValues.getAll`

***

### getOrNone

> `readonly` **getOrNone**: (`name`) => `string` \| `undefined`

The value with this name, or `undefined`.

#### Parameters

##### name

[`CustomAttributeName`](../type-aliases/CustomAttributeName.md)

#### Returns

`string` \| `undefined`

#### Inherited from

`INamedValues.getOrNone`

***

### has

> `readonly` **has**: (`name`) => `boolean`

#### Parameters

##### name

[`CustomAttributeName`](../type-aliases/CustomAttributeName.md)

#### Returns

`boolean`

#### Inherited from

`INamedValues.has`

***

### remove

> `readonly` **remove**: (...`names`) => `void`

#### Parameters

##### names

...readonly [`CustomAttributeName`](../type-aliases/CustomAttributeName.md)[]

#### Returns

`void`

#### Inherited from

`INamedValues.remove`

***

### set

> `readonly` **set**: (`values`) => `void`

Sets each of `values`, and keeps the others. One that is `undefined` is left out.

#### Parameters

##### values

`TValues`

#### Returns

`void`

#### Throws

If a name or a value is wrong.

#### Inherited from

`INamedValues.set`
