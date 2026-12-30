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

### name

> **name**: `string`

What the form calls it, or an empty string.

#### Inherited from

[`IFieldProperties`](IFieldProperties.md).[`name`](IFieldProperties.md#name)

***

### placeholder

> **placeholder**: `string`

The text to show while the field is empty, or an empty string.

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

***

### value

> **value**: `string`
