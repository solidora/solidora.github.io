[@solidora/web-page](../../index.md) / [index](../index.md) / IFieldProperties

# Interface: IFieldProperties

What every field of a form has.

## Extended by

- [`ICheckboxElement`](ICheckboxElement.md)
- [`IRadioElement`](IRadioElement.md)
- [`ISelectElement`](ISelectElement.md)
- [`ITextFieldProperties`](ITextFieldProperties.md)

## Properties

### disabled

> **disabled**: `boolean`

***

### required

> **required**: `boolean`

Whether the form needs it.

## Accessors

### form

#### Get Signature

> **get** **form**(): `string`

The id of its form, when it isn't inside of it.

##### Returns

`string`

#### Set Signature

> **set** **form**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

### name

#### Get Signature

> **get** **name**(): `string`

What the form calls it, or an empty string.

##### Returns

`string`

#### Set Signature

> **set** **name**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`
