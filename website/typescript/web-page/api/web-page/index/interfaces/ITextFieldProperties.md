[@solidora/web-page](../../index.md) / [index](../index.md) / ITextFieldProperties

# Interface: ITextFieldProperties

What a field to type in has.

## Extends

- [`IFieldProperties`](IFieldProperties.md)

## Extended by

- [`IInputElement`](IInputElement.md)
- [`ITextareaElement`](ITextareaElement.md)

## Properties

### autocomplete

> **autocomplete**: [`Autocomplete`](../type-aliases/Autocomplete.md) \| `undefined`

What the browser can fill it with, e.g. `"email"`.

***

### disabled

> **disabled**: `boolean`

#### Inherited from

[`IFieldProperties`](IFieldProperties.md).[`disabled`](IFieldProperties.md#disabled)

***

### maxLength

> **maxLength**: `number` \| `undefined`

How many characters it takes at most.

***

### minLength

> **minLength**: `number` \| `undefined`

How many characters it takes at least.

***

### readOnly

> **readOnly**: `boolean`

Whether the user can't change the value.

***

### required

> **required**: `boolean`

Whether the form needs it.

#### Inherited from

[`IFieldProperties`](IFieldProperties.md).[`required`](IFieldProperties.md#required)

## Accessors

### dirName

#### Get Signature

> **get** **dirName**(): `string`

What the form calls the direction of the text, to send it too.

##### Returns

`string`

#### Set Signature

> **set** **dirName**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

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

#### Inherited from

[`IFieldProperties`](IFieldProperties.md).[`form`](IFieldProperties.md#form)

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

#### Inherited from

[`IFieldProperties`](IFieldProperties.md).[`name`](IFieldProperties.md#name)

***

### placeholder

#### Get Signature

> **get** **placeholder**(): `string`

The text to show while the field is empty, or an empty string.

##### Returns

`string`

#### Set Signature

> **set** **placeholder**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`
