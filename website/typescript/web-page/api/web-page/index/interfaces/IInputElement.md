[@solidora/web-page](../../index.md) / [index](../index.md) / IInputElement

# Interface: IInputElement\<TType\>

A field with a text value: any HTML input but a checkbox or a radio button. When a selector says
its type, as `"input#age[type='number']"` does, its properties are more exact.

## Extends

- [`IElement`](IElement.md)\<`"input"`, `IInputElement`\<`TType`\>\>
- [`ITextFieldProperties`](ITextFieldProperties.md)

## Type Parameters

### TType

`TType` *extends* [`InputType`](../type-aliases/InputType.md) = [`InputType`](../type-aliases/InputType.md)

## Properties

### aria

> `readonly` **aria**: [`IAriaAttributes`](IAriaAttributes.md)

What it says to assistive tools, e.g. `aria.expanded = true`.

#### Inherited from

[`IElement`](IElement.md).[`aria`](IElement.md#aria)

***

### attributes

> `readonly` **attributes**: [`ICustomAttributes`](ICustomAttributes.md)

The attributes of yours, such as `"data-task"`. Those of HTML are properties.

#### Inherited from

[`IElement`](IElement.md).[`attributes`](IElement.md#attributes)

***

### autocapitalize

> **autocapitalize**: `"off"` \| `"none"` \| `"on"` \| `"sentences"` \| `"words"` \| `"characters"` \| `undefined`

Which letters the keyboard of a phone writes as capitals.

#### Inherited from

[`IElement`](IElement.md).[`autocapitalize`](IElement.md#autocapitalize)

***

### autocomplete

> **autocomplete**: [`Autocomplete`](../type-aliases/Autocomplete.md) \| `undefined`

What the browser can fill it with, e.g. `"email"`.

#### Inherited from

[`ITextFieldProperties`](ITextFieldProperties.md).[`autocomplete`](ITextFieldProperties.md#autocomplete)

***

### autofocus

> **autofocus**: `boolean`

Whether the browser gives it the focus when the page opens.

#### Inherited from

[`IElement`](IElement.md).[`autofocus`](IElement.md#autofocus)

***

### capture

> **capture**: `"user"` \| `"environment"` \| `undefined`

Which camera of a phone takes the file.

***

### classes

> `readonly` **classes**: [`IClasses`](IClasses.md)

#### Inherited from

[`IElement`](IElement.md).[`classes`](IElement.md#classes)

***

### content

> `readonly` **content**: [`IContent`](IContent.md)\<[`SelectableElements`](SelectableElements.md)\>

What it contains: to add, replace or remove.

#### Inherited from

[`IElement`](IElement.md).[`content`](IElement.md#content)

***

### contentEditable

> **contentEditable**: `boolean` \| `"plaintext-only"` \| `undefined`

Whether the user can write in it. `undefined` when only its parents say it.

#### Inherited from

[`IElement`](IElement.md).[`contentEditable`](IElement.md#contenteditable)

***

### dir

> **dir**: `"ltr"` \| `"rtl"` \| `"auto"` \| `undefined`

The direction of its text.

#### Inherited from

[`IElement`](IElement.md).[`dir`](IElement.md#dir)

***

### disabled

> **disabled**: `boolean`

#### Inherited from

[`ITextFieldProperties`](ITextFieldProperties.md).[`disabled`](ITextFieldProperties.md#disabled)

***

### draggable

> **draggable**: `boolean` \| `undefined`

Whether the user can drag it. `undefined` when it depends on its kind.

#### Inherited from

[`IElement`](IElement.md).[`draggable`](IElement.md#draggable)

***

### enterKeyHint

> **enterKeyHint**: `"search"` \| `"previous"` \| `"next"` \| `"enter"` \| `"done"` \| `"go"` \| `"send"` \| `undefined`

What the Enter key of a phone says.

#### Inherited from

[`IElement`](IElement.md).[`enterKeyHint`](IElement.md#enterkeyhint)

***

### formEnctype

> **formEnctype**: [`FormEncoding`](../type-aliases/FormEncoding.md) \| `undefined`

How the fields are sent with it, instead of the `enctype` of the form.

***

### formMethod

> **formMethod**: `"dialog"` \| `"get"` \| `"post"` \| `undefined`

Instead of the `method` of the form.

***

### formNoValidate

> **formNoValidate**: `boolean`

Whether the browser doesn't check the fields first.

***

### height

> **height**: `number` \| `undefined`

In pixels, before the styles.

***

### hidden

> **hidden**: `boolean`

Whether it has the "hidden" attribute. Styles can hide it too, which this doesn't say.

#### Inherited from

[`IElement`](IElement.md).[`hidden`](IElement.md#hidden)

***

### inert

> **inert**: `boolean`

Whether the user can't use it, nor anything inside.

#### Inherited from

[`IElement`](IElement.md).[`inert`](IElement.md#inert)

***

### inputMode

> **inputMode**: `"search"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"none"` \| `"numeric"` \| `"decimal"` \| `undefined`

The keyboard that a phone shows.

#### Inherited from

[`IElement`](IElement.md).[`inputMode`](IElement.md#inputmode)

***

### kind

> `readonly` **kind**: `"input"`

What it is, which TypeScript can use: `if (element.kind === "checkbox") element.checked`.

#### Inherited from

[`IElement`](IElement.md).[`kind`](IElement.md#kind)

***

### max

> **max**: [`InputLimit`](../type-aliases/InputLimit.md)\<`TType`\> \| `undefined`

The highest value.

***

### maxLength

> **maxLength**: `number` \| `undefined`

How many characters it takes at most.

#### Inherited from

[`ITextFieldProperties`](ITextFieldProperties.md).[`maxLength`](ITextFieldProperties.md#maxlength)

***

### min

> **min**: [`InputLimit`](../type-aliases/InputLimit.md)\<`TType`\> \| `undefined`

The lowest value: a number, or a text such as `"2030-01-31"` when it is a date or a time.

***

### minLength

> **minLength**: `number` \| `undefined`

How many characters it takes at least.

#### Inherited from

[`ITextFieldProperties`](ITextFieldProperties.md).[`minLength`](ITextFieldProperties.md#minlength)

***

### multiple

> **multiple**: `boolean`

Whether it takes several files, or several e-mail addresses.

***

### popover

> **popover**: `"manual"` \| `"auto"` \| `undefined`

Whether it shows above the page once a button opens it, and how the user closes it.

#### Inherited from

[`IElement`](IElement.md).[`popover`](IElement.md#popover)

***

### readOnly

> **readOnly**: `boolean`

Whether the user can't change the value.

#### Inherited from

[`ITextFieldProperties`](ITextFieldProperties.md).[`readOnly`](ITextFieldProperties.md#readonly)

***

### required

> **required**: `boolean`

Whether the form needs it.

#### Inherited from

[`ITextFieldProperties`](ITextFieldProperties.md).[`required`](ITextFieldProperties.md#required)

***

### size

> **size**: `number` \| `undefined`

How many characters it shows.

***

### spellcheck

> **spellcheck**: `boolean` \| `undefined`

Whether the browser checks the spelling. `undefined` when it chooses.

#### Inherited from

[`IElement`](IElement.md).[`spellcheck`](IElement.md#spellcheck)

***

### step

> **step**: `number` \| `"any"` \| `undefined`

What the values are multiples of.

***

### style

> `readonly` **style**: [`IStyle`](IStyle.md)

Its own styles, by their name in CSS.

#### Inherited from

[`IElement`](IElement.md).[`style`](IElement.md#style)

***

### tabIndex

> **tabIndex**: `number` \| `undefined`

Its place among what the Tab key goes to: 0 is that of the page, and -1 only lets the code give
it the focus. `undefined` when it depends on its kind.

#### Inherited from

[`IElement`](IElement.md).[`tabIndex`](IElement.md#tabindex)

***

### translate

> **translate**: `boolean` \| `undefined`

Whether a tool can translate it. `undefined` when only its parents say it.

#### Inherited from

[`IElement`](IElement.md).[`translate`](IElement.md#translate)

***

### type

> **type**: `TType`

What it is: "text" when nothing says it.

***

### value

> **value**: [`InputValue`](../type-aliases/InputValue.md)\<`TType`\>

A number, or nothing, for the type "number", and a text for the others.

***

### width

> **width**: `number` \| `undefined`

In pixels, before the styles.

## Accessors

### accept

#### Get Signature

> **get** **accept**(): `string`

The files that it takes, e.g. `"image/*"`.

##### Returns

`string`

#### Set Signature

> **set** **accept**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

### accessKey

#### Get Signature

> **get** **accessKey**(): `string`

The key that goes to it, with others that depend on the browser.

##### Returns

`string`

#### Set Signature

> **set** **accessKey**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

#### Inherited from

[`IElement`](IElement.md).[`accessKey`](IElement.md#accesskey)

***

### alt

#### Get Signature

> **get** **alt**(): `string`

For the type "image", the text to use instead.

##### Returns

`string`

#### Set Signature

> **set** **alt**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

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

#### Inherited from

[`ITextFieldProperties`](ITextFieldProperties.md).[`dirName`](ITextFieldProperties.md#dirname)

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

[`ITextFieldProperties`](ITextFieldProperties.md).[`form`](ITextFieldProperties.md#form)

***

### formAction

#### Get Signature

> **get** **formAction**(): `string`

Where the form goes with it, instead of its own `action`.

##### Returns

`string`

#### Set Signature

> **set** **formAction**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

### formTarget

#### Get Signature

> **get** **formTarget**(): [`OpeningTarget`](../type-aliases/OpeningTarget.md)

Where the answer opens, instead of the `target` of the form.

##### Returns

[`OpeningTarget`](../type-aliases/OpeningTarget.md)

#### Set Signature

> **set** **formTarget**(`value`): `void`

##### Parameters

###### value

[`OpeningTarget`](../type-aliases/OpeningTarget.md) \| `undefined`

##### Returns

`void`

***

### id

#### Get Signature

> **get** **id**(): `string`

##### Returns

`string`

#### Set Signature

> **set** **id**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

#### Inherited from

[`IElement`](IElement.md).[`id`](IElement.md#id)

***

### lang

#### Get Signature

> **get** **lang**(): `string`

The language of its text, e.g. `"fr"`.

##### Returns

`string`

#### Set Signature

> **set** **lang**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

#### Inherited from

[`IElement`](IElement.md).[`lang`](IElement.md#lang)

***

### list

#### Get Signature

> **get** **list**(): `string`

The id of a "datalist", with values to suggest.

##### Returns

`string`

#### Set Signature

> **set** **list**(`value`): `void`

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

#### Inherited from

[`ITextFieldProperties`](ITextFieldProperties.md).[`name`](ITextFieldProperties.md#name)

***

### pattern

#### Get Signature

> **get** **pattern**(): `string`

The regular expression that the whole value must match.

##### Returns

`string`

#### Set Signature

> **set** **pattern**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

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

#### Inherited from

[`ITextFieldProperties`](ITextFieldProperties.md).[`placeholder`](ITextFieldProperties.md#placeholder)

***

### src

#### Get Signature

> **get** **src**(): `string`

For the type "image", as it is written.

##### Returns

`string`

#### Set Signature

> **set** **src**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

### title

#### Get Signature

> **get** **title**(): `string`

The text that a browser shows next to the pointer.

##### Returns

`string`

#### Set Signature

> **set** **title**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

#### Inherited from

[`IElement`](IElement.md).[`title`](IElement.md#title)

## Methods

### addSiblingAt()

#### Call Signature

> **addSiblingAt**\<`K`\>(`place`, `kind`, `configure?`): [`SelectableElements`](SelectableElements.md)\[[`NewElementKey`](../type-aliases/NewElementKey.md)\<`K`\>\]

Adds a new element beside this one, and gives it: next to it (`"previous"` or `"next"`), or in
the content of its parent (`"start"`, `"end"` or an index, as `content.addAt()`).

##### Type Parameters

###### K

`K` *extends* [`NewElementKind`](../type-aliases/NewElementKind.md)

##### Parameters

###### place

[`SiblingPlace`](../type-aliases/SiblingPlace.md)

###### kind

`K`

###### configure?

(`element`) => `void`

##### Returns

[`SelectableElements`](SelectableElements.md)\[[`NewElementKey`](../type-aliases/NewElementKey.md)\<`K`\>\]

##### Throws

If this element has no parent.

##### Throws

If the parent contains fewer elements than the index.

##### Throws

If it is the body, or what to add can't be added.

##### Inherited from

[`IElement`](IElement.md).[`addSiblingAt`](IElement.md#addsiblingat)

#### Call Signature

> **addSiblingAt**\<`K`\>(`place`, `kind`, `attributes`, `configure?`): [`SelectableElements`](SelectableElements.md)\[[`NewElementKey`](../type-aliases/NewElementKey.md)\<`K`\>\]

##### Type Parameters

###### K

`K` *extends* [`NewElementKind`](../type-aliases/NewElementKind.md)

##### Parameters

###### place

[`SiblingPlace`](../type-aliases/SiblingPlace.md)

###### kind

`K`

###### attributes

[`ElementAttributes`](../type-aliases/ElementAttributes.md)\<`K`\> \| `undefined`

###### configure?

(`element`) => `void`

##### Returns

[`SelectableElements`](SelectableElements.md)\[[`NewElementKey`](../type-aliases/NewElementKey.md)\<`K`\>\]

##### Inherited from

[`IElement`](IElement.md).[`addSiblingAt`](IElement.md#addsiblingat)

#### Call Signature

> **addSiblingAt**(`place`, `content`): `void`

Adds beside this one a list of new elements, of elements of this page, and of texts.

##### Parameters

###### place

[`SiblingPlace`](../type-aliases/SiblingPlace.md)

###### content

readonly [`ElementContent`](../type-aliases/ElementContent.md)[]

##### Returns

`void`

##### Inherited from

[`IElement`](IElement.md).[`addSiblingAt`](IElement.md#addsiblingat)

***

### closest()

> **closest**\<`K`\>(`kind`): [`SelectableElements`](SelectableElements.md)\[`K`\] \| `undefined`

The element itself, or its nearest parent, of this kind.

#### Type Parameters

##### K

`K` *extends* keyof [`WebPageElements`](WebPageElements.md)

#### Parameters

##### kind

`K`

#### Returns

[`SelectableElements`](SelectableElements.md)\[`K`\] \| `undefined`

#### Throws

If `kind` is unknown.

#### Inherited from

[`IElement`](IElement.md).[`closest`](IElement.md#closest)

***

### focus()

> **focus**(): `void`

Gives it the focus, if it can have it.

#### Returns

`void`

#### Inherited from

[`IElement`](IElement.md).[`focus`](IElement.md#focus)

***

### getAll()

#### Call Signature

> **getAll**\<`K`\>(`kind`, `filter?`): readonly [`SelectableElements`](SelectableElements.md)\[`K`\][]

Every element of this kind inside, in page order, or an empty list. The list doesn't change
afterwards. `filter` keeps only those that have some classes and attributes.

##### Type Parameters

###### K

`K` *extends* keyof [`WebPageElements`](WebPageElements.md)

##### Parameters

###### kind

`K`

###### filter?

[`IInsideFilter`](IInsideFilter.md)

##### Returns

readonly [`SelectableElements`](SelectableElements.md)\[`K`\][]

##### Throws

If `kind` is unknown, or `filter` has a wrong class or attribute.

##### Inherited from

[`IElement`](IElement.md).[`getAll`](IElement.md#getall)

#### Call Signature

> **getAll**\<`S`\>(`selector`, `options?`): readonly [`SelectableElements`](SelectableElements.md)\[`Extract`\<`LastKindsOf`\<`WithoutValues`\<`S`, `"number"` \| `"search"` \| `"time"` \| `"button"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"`\>\>, keyof WebPageElements \| [`TypedInput`](../type-aliases/TypedInput.md)\<`"number"` \| `"search"` \| `"time"` \| `"button"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"`\>\>\][]

Every element inside that a CSS selector finds, in page order, or an empty list, e.g.
`getAll("li.done")` or `getAll("input[required], textarea")`. As in the DOM, the first parts of
the selector can be outside of this element.

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

###### options?

[`IInsideOptions`](IInsideOptions.md)

##### Returns

readonly [`SelectableElements`](SelectableElements.md)\[`Extract`\<`LastKindsOf`\<`WithoutValues`\<`S`, `"number"` \| `"search"` \| `"time"` \| `"button"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"`\>\>, keyof WebPageElements \| [`TypedInput`](../type-aliases/TypedInput.md)\<`"number"` \| `"search"` \| `"time"` \| `"button"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"`\>\>\][]

##### Throws

If `selector` is not one that `ElementSelector` accepts.

##### Inherited from

[`IElement`](IElement.md).[`getAll`](IElement.md#getall)

***

### matches()

> **matches**\<`S`\>(`selector`): `boolean`

Whether a selector finds it, e.g. `matches("li.done")`.

#### Type Parameters

##### S

`S` *extends* `string`

#### Parameters

##### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

#### Returns

`boolean`

#### Throws

If `selector` is not one that `ElementSelector` accepts.

#### Inherited from

[`IElement`](IElement.md).[`matches`](IElement.md#matches)

***

### onClick()

#### Call Signature

> **onClick**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` for each click of the primary button. Disabled controls have none.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onClick`](IElement.md#onclick)

#### Call Signature

> **onClick**\<`S`\>(`selector`, `handler`): [`IEventListener`](IEventListener.md)

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onClick`](IElement.md#onclick)

***

### onFocused()

#### Call Signature

> **onFocused**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` when this element gets the focus.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onFocused`](IElement.md#onfocused)

#### Call Signature

> **onFocused**\<`S`\>(`selector`, `handler`): [`IEventListener`](IEventListener.md)

Calls `handler` when the element gets the focus.

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onFocused`](IElement.md#onfocused)

***

### onKeyDown()

#### Call Signature

> **onKeyDown**(`shortcut`, `handler`): [`IEventListener`](IEventListener.md)

Calls `handler` when exactly the keys of `shortcut` are down, e.g. `"ControlOrMeta+S"`. While a
key is held down, it is called again. It isn't while an input method composes a character.

##### Parameters

###### shortcut

[`ShortcutKey`](../type-aliases/ShortcutKey.md) \| `"Control+A"` \| `"Control+B"` \| `"Control+C"` \| `"Control+D"` \| `"Control+E"` \| `"Control+F"` \| `"Control+G"` \| `"Control+H"` \| `"Control+I"` \| `"Control+J"` \| `"Control+K"` \| `"Control+L"` \| `"Control+M"` \| `"Control+N"` \| `"Control+O"` \| `"Control+P"` \| `"Control+Q"` \| `"Control+R"` \| `"Control+S"` \| `"Control+T"` \| `"Control+U"` \| `"Control+V"` \| `"Control+W"` \| `"Control+X"` \| `"Control+Y"` \| `"Control+Z"` \| `"Control+0"` \| `"Control+1"` \| `"Control+2"` \| `"Control+3"` \| `"Control+4"` \| `"Control+5"` \| `"Control+6"` \| `"Control+7"` \| `"Control+8"` \| `"Control+9"` \| `"Control+F1"` \| `"Control+F2"` \| `"Control+F3"` \| `"Control+F4"` \| `"Control+F5"` \| `"Control+F6"` \| `"Control+F7"` \| `"Control+F8"` \| `"Control+F9"` \| `"Control+F10"` \| `"Control+F11"` \| `"Control+F12"` \| `"Control+Enter"` \| `"Control+Escape"` \| `"Control+Tab"` \| `"Control+Space"` \| `"Control+Backspace"` \| `"Control+Delete"` \| `"Control+Insert"` \| `"Control+Home"` \| `"Control+End"` \| `"Control+PageUp"` \| `"Control+PageDown"` \| `"Control+ArrowUp"` \| `"Control+ArrowDown"` \| `"Control+ArrowLeft"` \| `"Control+ArrowRight"` \| `"Meta+A"` \| `"Meta+B"` \| `"Meta+C"` \| `"Meta+D"` \| `"Meta+E"` \| `"Meta+F"` \| `"Meta+G"` \| `"Meta+H"` \| `"Meta+I"` \| `"Meta+J"` \| `"Meta+K"` \| `"Meta+L"` \| `"Meta+M"` \| `"Meta+N"` \| `"Meta+O"` \| `"Meta+P"` \| `"Meta+Q"` \| `"Meta+R"` \| `"Meta+S"` \| `"Meta+T"` \| `"Meta+U"` \| `"Meta+V"` \| `"Meta+W"` \| `"Meta+X"` \| `"Meta+Y"` \| `"Meta+Z"` \| `"Meta+0"` \| `"Meta+1"` \| `"Meta+2"` \| `"Meta+3"` \| `"Meta+4"` \| `"Meta+5"` \| `"Meta+6"` \| `"Meta+7"` \| `"Meta+8"` \| `"Meta+9"` \| `"Meta+F1"` \| `"Meta+F2"` \| `"Meta+F3"` \| `"Meta+F4"` \| `"Meta+F5"` \| `"Meta+F6"` \| `"Meta+F7"` \| `"Meta+F8"` \| `"Meta+F9"` \| `"Meta+F10"` \| `"Meta+F11"` \| `"Meta+F12"` \| `"Meta+Enter"` \| `"Meta+Escape"` \| `"Meta+Tab"` \| `"Meta+Space"` \| `"Meta+Backspace"` \| `"Meta+Delete"` \| `"Meta+Insert"` \| `"Meta+Home"` \| `"Meta+End"` \| `"Meta+PageUp"` \| `"Meta+PageDown"` \| `"Meta+ArrowUp"` \| `"Meta+ArrowDown"` \| `"Meta+ArrowLeft"` \| `"Meta+ArrowRight"` \| `"ControlOrMeta+A"` \| `"ControlOrMeta+B"` \| `"ControlOrMeta+C"` \| `"ControlOrMeta+D"` \| `"ControlOrMeta+E"` \| `"ControlOrMeta+F"` \| `"ControlOrMeta+G"` \| `"ControlOrMeta+H"` \| `"ControlOrMeta+I"` \| `"ControlOrMeta+J"` \| `"ControlOrMeta+K"` \| `"ControlOrMeta+L"` \| `"ControlOrMeta+M"` \| `"ControlOrMeta+N"` \| `"ControlOrMeta+O"` \| `"ControlOrMeta+P"` \| `"ControlOrMeta+Q"` \| `"ControlOrMeta+R"` \| `"ControlOrMeta+S"` \| `"ControlOrMeta+T"` \| `"ControlOrMeta+U"` \| `"ControlOrMeta+V"` \| `"ControlOrMeta+W"` \| `"ControlOrMeta+X"` \| `"ControlOrMeta+Y"` \| `"ControlOrMeta+Z"` \| `"ControlOrMeta+0"` \| `"ControlOrMeta+1"` \| `"ControlOrMeta+2"` \| `"ControlOrMeta+3"` \| `"ControlOrMeta+4"` \| `"ControlOrMeta+5"` \| `"ControlOrMeta+6"` \| `"ControlOrMeta+7"` \| `"ControlOrMeta+8"` \| `"ControlOrMeta+9"` \| `"ControlOrMeta+F1"` \| `"ControlOrMeta+F2"` \| `"ControlOrMeta+F3"` \| `"ControlOrMeta+F4"` \| `"ControlOrMeta+F5"` \| `"ControlOrMeta+F6"` \| `"ControlOrMeta+F7"` \| `"ControlOrMeta+F8"` \| `"ControlOrMeta+F9"` \| `"ControlOrMeta+F10"` \| `"ControlOrMeta+F11"` \| `"ControlOrMeta+F12"` \| `"ControlOrMeta+Enter"` \| `"ControlOrMeta+Escape"` \| `"ControlOrMeta+Tab"` \| `"ControlOrMeta+Space"` \| `"ControlOrMeta+Backspace"` \| `"ControlOrMeta+Delete"` \| `"ControlOrMeta+Insert"` \| `"ControlOrMeta+Home"` \| `"ControlOrMeta+End"` \| `"ControlOrMeta+PageUp"` \| `"ControlOrMeta+PageDown"` \| `"ControlOrMeta+ArrowUp"` \| `"ControlOrMeta+ArrowDown"` \| `"ControlOrMeta+ArrowLeft"` \| `"ControlOrMeta+ArrowRight"` \| `"Alt+A"` \| `"Alt+B"` \| `"Alt+C"` \| `"Alt+D"` \| `"Alt+E"` \| `"Alt+F"` \| `"Alt+G"` \| `"Alt+H"` \| `"Alt+I"` \| `"Alt+J"` \| `"Alt+K"` \| `"Alt+L"` \| `"Alt+M"` \| `"Alt+N"` \| `"Alt+O"` \| `"Alt+P"` \| `"Alt+Q"` \| `"Alt+R"` \| `"Alt+S"` \| `"Alt+T"` \| `"Alt+U"` \| `"Alt+V"` \| `"Alt+W"` \| `"Alt+X"` \| `"Alt+Y"` \| `"Alt+Z"` \| `"Alt+0"` \| `"Alt+1"` \| `"Alt+2"` \| `"Alt+3"` \| `"Alt+4"` \| `"Alt+5"` \| `"Alt+6"` \| `"Alt+7"` \| `"Alt+8"` \| `"Alt+9"` \| `"Alt+F1"` \| `"Alt+F2"` \| `"Alt+F3"` \| `"Alt+F4"` \| `"Alt+F5"` \| `"Alt+F6"` \| `"Alt+F7"` \| `"Alt+F8"` \| `"Alt+F9"` \| `"Alt+F10"` \| `"Alt+F11"` \| `"Alt+F12"` \| `"Alt+Enter"` \| `"Alt+Escape"` \| `"Alt+Tab"` \| `"Alt+Space"` \| `"Alt+Backspace"` \| `"Alt+Delete"` \| `"Alt+Insert"` \| `"Alt+Home"` \| `"Alt+End"` \| `"Alt+PageUp"` \| `"Alt+PageDown"` \| `"Alt+ArrowUp"` \| `"Alt+ArrowDown"` \| `"Alt+ArrowLeft"` \| `"Alt+ArrowRight"` \| `"Shift+A"` \| `"Shift+B"` \| `"Shift+C"` \| `"Shift+D"` \| `"Shift+E"` \| `"Shift+F"` \| `"Shift+G"` \| `"Shift+H"` \| `"Shift+I"` \| `"Shift+J"` \| `"Shift+K"` \| `"Shift+L"` \| `"Shift+M"` \| `"Shift+N"` \| `"Shift+O"` \| `"Shift+P"` \| `"Shift+Q"` \| `"Shift+R"` \| `"Shift+S"` \| `"Shift+T"` \| `"Shift+U"` \| `"Shift+V"` \| `"Shift+W"` \| `"Shift+X"` \| `"Shift+Y"` \| `"Shift+Z"` \| `"Shift+0"` \| `"Shift+1"` \| `"Shift+2"` \| `"Shift+3"` \| `"Shift+4"` \| `"Shift+5"` \| `"Shift+6"` \| `"Shift+7"` \| `"Shift+8"` \| `"Shift+9"` \| `"Shift+F1"` \| `"Shift+F2"` \| `"Shift+F3"` \| `"Shift+F4"` \| `"Shift+F5"` \| `"Shift+F6"` \| `"Shift+F7"` \| `"Shift+F8"` \| `"Shift+F9"` \| `"Shift+F10"` \| `"Shift+F11"` \| `"Shift+F12"` \| `"Shift+Enter"` \| `"Shift+Escape"` \| `"Shift+Tab"` \| `"Shift+Space"` \| `"Shift+Backspace"` \| `"Shift+Delete"` \| `"Shift+Insert"` \| `"Shift+Home"` \| `"Shift+End"` \| `"Shift+PageUp"` \| `"Shift+PageDown"` \| `"Shift+ArrowUp"` \| `"Shift+ArrowDown"` \| `"Shift+ArrowLeft"` \| `"Shift+ArrowRight"` \| `"Alt+Shift+A"` \| `"Alt+Shift+B"` \| `"Alt+Shift+C"` \| `"Alt+Shift+D"` \| `"Alt+Shift+E"` \| `"Alt+Shift+F"` \| `"Alt+Shift+G"` \| `"Alt+Shift+H"` \| `"Alt+Shift+I"` \| `"Alt+Shift+J"` \| `"Alt+Shift+K"` \| `"Alt+Shift+L"` \| `"Alt+Shift+M"` \| `"Alt+Shift+N"` \| `"Alt+Shift+O"` \| `"Alt+Shift+P"` \| `"Alt+Shift+Q"` \| `"Alt+Shift+R"` \| `"Alt+Shift+S"` \| `"Alt+Shift+T"` \| `"Alt+Shift+U"` \| `"Alt+Shift+V"` \| `"Alt+Shift+W"` \| `"Alt+Shift+X"` \| `"Alt+Shift+Y"` \| `"Alt+Shift+Z"` \| `"Alt+Shift+0"` \| `"Alt+Shift+1"` \| `"Alt+Shift+2"` \| `"Alt+Shift+3"` \| `"Alt+Shift+4"` \| `"Alt+Shift+5"` \| `"Alt+Shift+6"` \| `"Alt+Shift+7"` \| `"Alt+Shift+8"` \| `"Alt+Shift+9"` \| `"Alt+Shift+F1"` \| `"Alt+Shift+F2"` \| `"Alt+Shift+F3"` \| `"Alt+Shift+F4"` \| `"Alt+Shift+F5"` \| `"Alt+Shift+F6"` \| `"Alt+Shift+F7"` \| `"Alt+Shift+F8"` \| `"Alt+Shift+F9"` \| `"Alt+Shift+F10"` \| `"Alt+Shift+F11"` \| `"Alt+Shift+F12"` \| `"Alt+Shift+Enter"` \| `"Alt+Shift+Escape"` \| `"Alt+Shift+Tab"` \| `"Alt+Shift+Space"` \| `"Alt+Shift+Backspace"` \| `"Alt+Shift+Delete"` \| `"Alt+Shift+Insert"` \| `"Alt+Shift+Home"` \| `"Alt+Shift+End"` \| `"Alt+Shift+PageUp"` \| `"Alt+Shift+PageDown"` \| `"Alt+Shift+ArrowUp"` \| `"Alt+Shift+ArrowDown"` \| `"Alt+Shift+ArrowLeft"` \| `"Alt+Shift+ArrowRight"` \| `"Control+Shift+A"` \| `"Control+Shift+B"` \| `"Control+Shift+C"` \| `"Control+Shift+D"` \| `"Control+Shift+E"` \| `"Control+Shift+F"` \| `"Control+Shift+G"` \| `"Control+Shift+H"` \| `"Control+Shift+I"` \| `"Control+Shift+J"` \| `"Control+Shift+K"` \| `"Control+Shift+L"` \| `"Control+Shift+M"` \| `"Control+Shift+N"` \| `"Control+Shift+O"` \| `"Control+Shift+P"` \| `"Control+Shift+Q"` \| `"Control+Shift+R"` \| `"Control+Shift+S"` \| `"Control+Shift+T"` \| `"Control+Shift+U"` \| `"Control+Shift+V"` \| `"Control+Shift+W"` \| `"Control+Shift+X"` \| `"Control+Shift+Y"` \| `"Control+Shift+Z"` \| `"Control+Shift+0"` \| `"Control+Shift+1"` \| `"Control+Shift+2"` \| `"Control+Shift+3"` \| `"Control+Shift+4"` \| `"Control+Shift+5"` \| `"Control+Shift+6"` \| `"Control+Shift+7"` \| `"Control+Shift+8"` \| `"Control+Shift+9"` \| `"Control+Shift+F1"` \| `"Control+Shift+F2"` \| `"Control+Shift+F3"` \| `"Control+Shift+F4"` \| `"Control+Shift+F5"` \| `"Control+Shift+F6"` \| `"Control+Shift+F7"` \| `"Control+Shift+F8"` \| `"Control+Shift+F9"` \| `"Control+Shift+F10"` \| `"Control+Shift+F11"` \| `"Control+Shift+F12"` \| `"Control+Shift+Enter"` \| `"Control+Shift+Escape"` \| `"Control+Shift+Tab"` \| `"Control+Shift+Space"` \| `"Control+Shift+Backspace"` \| `"Control+Shift+Delete"` \| `"Control+Shift+Insert"` \| `"Control+Shift+Home"` \| `"Control+Shift+End"` \| `"Control+Shift+PageUp"` \| `"Control+Shift+PageDown"` \| `"Control+Shift+ArrowUp"` \| `"Control+Shift+ArrowDown"` \| `"Control+Shift+ArrowLeft"` \| `"Control+Shift+ArrowRight"` \| `"Control+Alt+A"` \| `"Control+Alt+B"` \| `"Control+Alt+C"` \| `"Control+Alt+D"` \| `"Control+Alt+E"` \| `"Control+Alt+F"` \| `"Control+Alt+G"` \| `"Control+Alt+H"` \| `"Control+Alt+I"` \| `"Control+Alt+J"` \| `"Control+Alt+K"` \| `"Control+Alt+L"` \| `"Control+Alt+M"` \| `"Control+Alt+N"` \| `"Control+Alt+O"` \| `"Control+Alt+P"` \| `"Control+Alt+Q"` \| `"Control+Alt+R"` \| `"Control+Alt+S"` \| `"Control+Alt+T"` \| `"Control+Alt+U"` \| `"Control+Alt+V"` \| `"Control+Alt+W"` \| `"Control+Alt+X"` \| `"Control+Alt+Y"` \| `"Control+Alt+Z"` \| `"Control+Alt+0"` \| `"Control+Alt+1"` \| `"Control+Alt+2"` \| `"Control+Alt+3"` \| `"Control+Alt+4"` \| `"Control+Alt+5"` \| `"Control+Alt+6"` \| `"Control+Alt+7"` \| `"Control+Alt+8"` \| `"Control+Alt+9"` \| `"Control+Alt+F1"` \| `"Control+Alt+F2"` \| `"Control+Alt+F3"` \| `"Control+Alt+F4"` \| `"Control+Alt+F5"` \| `"Control+Alt+F6"` \| `"Control+Alt+F7"` \| `"Control+Alt+F8"` \| `"Control+Alt+F9"` \| `"Control+Alt+F10"` \| `"Control+Alt+F11"` \| `"Control+Alt+F12"` \| `"Control+Alt+Enter"` \| `"Control+Alt+Escape"` \| `"Control+Alt+Tab"` \| `"Control+Alt+Space"` \| `"Control+Alt+Backspace"` \| `"Control+Alt+Delete"` \| `"Control+Alt+Insert"` \| `"Control+Alt+Home"` \| `"Control+Alt+End"` \| `"Control+Alt+PageUp"` \| `"Control+Alt+PageDown"` \| `"Control+Alt+ArrowUp"` \| `"Control+Alt+ArrowDown"` \| `"Control+Alt+ArrowLeft"` \| `"Control+Alt+ArrowRight"` \| `"Control+Alt+Shift+A"` \| `"Control+Alt+Shift+B"` \| `"Control+Alt+Shift+C"` \| `"Control+Alt+Shift+D"` \| `"Control+Alt+Shift+E"` \| `"Control+Alt+Shift+F"` \| `"Control+Alt+Shift+G"` \| `"Control+Alt+Shift+H"` \| `"Control+Alt+Shift+I"` \| `"Control+Alt+Shift+J"` \| `"Control+Alt+Shift+K"` \| `"Control+Alt+Shift+L"` \| `"Control+Alt+Shift+M"` \| `"Control+Alt+Shift+N"` \| `"Control+Alt+Shift+O"` \| `"Control+Alt+Shift+P"` \| `"Control+Alt+Shift+Q"` \| `"Control+Alt+Shift+R"` \| `"Control+Alt+Shift+S"` \| `"Control+Alt+Shift+T"` \| `"Control+Alt+Shift+U"` \| `"Control+Alt+Shift+V"` \| `"Control+Alt+Shift+W"` \| `"Control+Alt+Shift+X"` \| `"Control+Alt+Shift+Y"` \| `"Control+Alt+Shift+Z"` \| `"Control+Alt+Shift+0"` \| `"Control+Alt+Shift+1"` \| `"Control+Alt+Shift+2"` \| `"Control+Alt+Shift+3"` \| `"Control+Alt+Shift+4"` \| `"Control+Alt+Shift+5"` \| `"Control+Alt+Shift+6"` \| `"Control+Alt+Shift+7"` \| `"Control+Alt+Shift+8"` \| `"Control+Alt+Shift+9"` \| `"Control+Alt+Shift+F1"` \| `"Control+Alt+Shift+F2"` \| `"Control+Alt+Shift+F3"` \| `"Control+Alt+Shift+F4"` \| `"Control+Alt+Shift+F5"` \| `"Control+Alt+Shift+F6"` \| `"Control+Alt+Shift+F7"` \| `"Control+Alt+Shift+F8"` \| `"Control+Alt+Shift+F9"` \| `"Control+Alt+Shift+F10"` \| `"Control+Alt+Shift+F11"` \| `"Control+Alt+Shift+F12"` \| `"Control+Alt+Shift+Enter"` \| `"Control+Alt+Shift+Escape"` \| `"Control+Alt+Shift+Tab"` \| `"Control+Alt+Shift+Space"` \| `"Control+Alt+Shift+Backspace"` \| `"Control+Alt+Shift+Delete"` \| `"Control+Alt+Shift+Insert"` \| `"Control+Alt+Shift+Home"` \| `"Control+Alt+Shift+End"` \| `"Control+Alt+Shift+PageUp"` \| `"Control+Alt+Shift+PageDown"` \| `"Control+Alt+Shift+ArrowUp"` \| `"Control+Alt+Shift+ArrowDown"` \| `"Control+Alt+Shift+ArrowLeft"` \| `"Control+Alt+Shift+ArrowRight"` \| `"Meta+Shift+A"` \| `"Meta+Shift+B"` \| `"Meta+Shift+C"` \| `"Meta+Shift+D"` \| `"Meta+Shift+E"` \| `"Meta+Shift+F"` \| `"Meta+Shift+G"` \| `"Meta+Shift+H"` \| `"Meta+Shift+I"` \| `"Meta+Shift+J"` \| `"Meta+Shift+K"` \| `"Meta+Shift+L"` \| `"Meta+Shift+M"` \| `"Meta+Shift+N"` \| `"Meta+Shift+O"` \| `"Meta+Shift+P"` \| `"Meta+Shift+Q"` \| `"Meta+Shift+R"` \| `"Meta+Shift+S"` \| `"Meta+Shift+T"` \| `"Meta+Shift+U"` \| `"Meta+Shift+V"` \| `"Meta+Shift+W"` \| `"Meta+Shift+X"` \| `"Meta+Shift+Y"` \| `"Meta+Shift+Z"` \| `"Meta+Shift+0"` \| `"Meta+Shift+1"` \| `"Meta+Shift+2"` \| `"Meta+Shift+3"` \| `"Meta+Shift+4"` \| `"Meta+Shift+5"` \| `"Meta+Shift+6"` \| `"Meta+Shift+7"` \| `"Meta+Shift+8"` \| `"Meta+Shift+9"` \| `"Meta+Shift+F1"` \| `"Meta+Shift+F2"` \| `"Meta+Shift+F3"` \| `"Meta+Shift+F4"` \| `"Meta+Shift+F5"` \| `"Meta+Shift+F6"` \| `"Meta+Shift+F7"` \| `"Meta+Shift+F8"` \| `"Meta+Shift+F9"` \| `"Meta+Shift+F10"` \| `"Meta+Shift+F11"` \| `"Meta+Shift+F12"` \| `"Meta+Shift+Enter"` \| `"Meta+Shift+Escape"` \| `"Meta+Shift+Tab"` \| `"Meta+Shift+Space"` \| `"Meta+Shift+Backspace"` \| `"Meta+Shift+Delete"` \| `"Meta+Shift+Insert"` \| `"Meta+Shift+Home"` \| `"Meta+Shift+End"` \| `"Meta+Shift+PageUp"` \| `"Meta+Shift+PageDown"` \| `"Meta+Shift+ArrowUp"` \| `"Meta+Shift+ArrowDown"` \| `"Meta+Shift+ArrowLeft"` \| `"Meta+Shift+ArrowRight"` \| `"Meta+Alt+A"` \| `"Meta+Alt+B"` \| `"Meta+Alt+C"` \| `"Meta+Alt+D"` \| `"Meta+Alt+E"` \| `"Meta+Alt+F"` \| `"Meta+Alt+G"` \| `"Meta+Alt+H"` \| `"Meta+Alt+I"` \| `"Meta+Alt+J"` \| `"Meta+Alt+K"` \| `"Meta+Alt+L"` \| `"Meta+Alt+M"` \| `"Meta+Alt+N"` \| `"Meta+Alt+O"` \| `"Meta+Alt+P"` \| `"Meta+Alt+Q"` \| `"Meta+Alt+R"` \| `"Meta+Alt+S"` \| `"Meta+Alt+T"` \| `"Meta+Alt+U"` \| `"Meta+Alt+V"` \| `"Meta+Alt+W"` \| `"Meta+Alt+X"` \| `"Meta+Alt+Y"` \| `"Meta+Alt+Z"` \| `"Meta+Alt+0"` \| `"Meta+Alt+1"` \| `"Meta+Alt+2"` \| `"Meta+Alt+3"` \| `"Meta+Alt+4"` \| `"Meta+Alt+5"` \| `"Meta+Alt+6"` \| `"Meta+Alt+7"` \| `"Meta+Alt+8"` \| `"Meta+Alt+9"` \| `"Meta+Alt+F1"` \| `"Meta+Alt+F2"` \| `"Meta+Alt+F3"` \| `"Meta+Alt+F4"` \| `"Meta+Alt+F5"` \| `"Meta+Alt+F6"` \| `"Meta+Alt+F7"` \| `"Meta+Alt+F8"` \| `"Meta+Alt+F9"` \| `"Meta+Alt+F10"` \| `"Meta+Alt+F11"` \| `"Meta+Alt+F12"` \| `"Meta+Alt+Enter"` \| `"Meta+Alt+Escape"` \| `"Meta+Alt+Tab"` \| `"Meta+Alt+Space"` \| `"Meta+Alt+Backspace"` \| `"Meta+Alt+Delete"` \| `"Meta+Alt+Insert"` \| `"Meta+Alt+Home"` \| `"Meta+Alt+End"` \| `"Meta+Alt+PageUp"` \| `"Meta+Alt+PageDown"` \| `"Meta+Alt+ArrowUp"` \| `"Meta+Alt+ArrowDown"` \| `"Meta+Alt+ArrowLeft"` \| `"Meta+Alt+ArrowRight"` \| `"Meta+Alt+Shift+A"` \| `"Meta+Alt+Shift+B"` \| `"Meta+Alt+Shift+C"` \| `"Meta+Alt+Shift+D"` \| `"Meta+Alt+Shift+E"` \| `"Meta+Alt+Shift+F"` \| `"Meta+Alt+Shift+G"` \| `"Meta+Alt+Shift+H"` \| `"Meta+Alt+Shift+I"` \| `"Meta+Alt+Shift+J"` \| `"Meta+Alt+Shift+K"` \| `"Meta+Alt+Shift+L"` \| `"Meta+Alt+Shift+M"` \| `"Meta+Alt+Shift+N"` \| `"Meta+Alt+Shift+O"` \| `"Meta+Alt+Shift+P"` \| `"Meta+Alt+Shift+Q"` \| `"Meta+Alt+Shift+R"` \| `"Meta+Alt+Shift+S"` \| `"Meta+Alt+Shift+T"` \| `"Meta+Alt+Shift+U"` \| `"Meta+Alt+Shift+V"` \| `"Meta+Alt+Shift+W"` \| `"Meta+Alt+Shift+X"` \| `"Meta+Alt+Shift+Y"` \| `"Meta+Alt+Shift+Z"` \| `"Meta+Alt+Shift+0"` \| `"Meta+Alt+Shift+1"` \| `"Meta+Alt+Shift+2"` \| `"Meta+Alt+Shift+3"` \| `"Meta+Alt+Shift+4"` \| `"Meta+Alt+Shift+5"` \| `"Meta+Alt+Shift+6"` \| `"Meta+Alt+Shift+7"` \| `"Meta+Alt+Shift+8"` \| `"Meta+Alt+Shift+9"` \| `"Meta+Alt+Shift+F1"` \| `"Meta+Alt+Shift+F2"` \| `"Meta+Alt+Shift+F3"` \| `"Meta+Alt+Shift+F4"` \| `"Meta+Alt+Shift+F5"` \| `"Meta+Alt+Shift+F6"` \| `"Meta+Alt+Shift+F7"` \| `"Meta+Alt+Shift+F8"` \| `"Meta+Alt+Shift+F9"` \| `"Meta+Alt+Shift+F10"` \| `"Meta+Alt+Shift+F11"` \| `"Meta+Alt+Shift+F12"` \| `"Meta+Alt+Shift+Enter"` \| `"Meta+Alt+Shift+Escape"` \| `"Meta+Alt+Shift+Tab"` \| `"Meta+Alt+Shift+Space"` \| `"Meta+Alt+Shift+Backspace"` \| `"Meta+Alt+Shift+Delete"` \| `"Meta+Alt+Shift+Insert"` \| `"Meta+Alt+Shift+Home"` \| `"Meta+Alt+Shift+End"` \| `"Meta+Alt+Shift+PageUp"` \| `"Meta+Alt+Shift+PageDown"` \| `"Meta+Alt+Shift+ArrowUp"` \| `"Meta+Alt+Shift+ArrowDown"` \| `"Meta+Alt+Shift+ArrowLeft"` \| `"Meta+Alt+Shift+ArrowRight"` \| `"ControlOrMeta+Shift+A"` \| `"ControlOrMeta+Shift+B"` \| `"ControlOrMeta+Shift+C"` \| `"ControlOrMeta+Shift+D"` \| `"ControlOrMeta+Shift+E"` \| `"ControlOrMeta+Shift+F"` \| `"ControlOrMeta+Shift+G"` \| `"ControlOrMeta+Shift+H"` \| `"ControlOrMeta+Shift+I"` \| `"ControlOrMeta+Shift+J"` \| `"ControlOrMeta+Shift+K"` \| `"ControlOrMeta+Shift+L"` \| `"ControlOrMeta+Shift+M"` \| `"ControlOrMeta+Shift+N"` \| `"ControlOrMeta+Shift+O"` \| `"ControlOrMeta+Shift+P"` \| `"ControlOrMeta+Shift+Q"` \| `"ControlOrMeta+Shift+R"` \| `"ControlOrMeta+Shift+S"` \| `"ControlOrMeta+Shift+T"` \| `"ControlOrMeta+Shift+U"` \| `"ControlOrMeta+Shift+V"` \| `"ControlOrMeta+Shift+W"` \| `"ControlOrMeta+Shift+X"` \| `"ControlOrMeta+Shift+Y"` \| `"ControlOrMeta+Shift+Z"` \| `"ControlOrMeta+Shift+0"` \| `"ControlOrMeta+Shift+1"` \| `"ControlOrMeta+Shift+2"` \| `"ControlOrMeta+Shift+3"` \| `"ControlOrMeta+Shift+4"` \| `"ControlOrMeta+Shift+5"` \| `"ControlOrMeta+Shift+6"` \| `"ControlOrMeta+Shift+7"` \| `"ControlOrMeta+Shift+8"` \| `"ControlOrMeta+Shift+9"` \| `"ControlOrMeta+Shift+F1"` \| `"ControlOrMeta+Shift+F2"` \| `"ControlOrMeta+Shift+F3"` \| `"ControlOrMeta+Shift+F4"` \| `"ControlOrMeta+Shift+F5"` \| `"ControlOrMeta+Shift+F6"` \| `"ControlOrMeta+Shift+F7"` \| `"ControlOrMeta+Shift+F8"` \| `"ControlOrMeta+Shift+F9"` \| `"ControlOrMeta+Shift+F10"` \| `"ControlOrMeta+Shift+F11"` \| `"ControlOrMeta+Shift+F12"` \| `"ControlOrMeta+Shift+Enter"` \| `"ControlOrMeta+Shift+Escape"` \| `"ControlOrMeta+Shift+Tab"` \| `"ControlOrMeta+Shift+Space"` \| `"ControlOrMeta+Shift+Backspace"` \| `"ControlOrMeta+Shift+Delete"` \| `"ControlOrMeta+Shift+Insert"` \| `"ControlOrMeta+Shift+Home"` \| `"ControlOrMeta+Shift+End"` \| `"ControlOrMeta+Shift+PageUp"` \| `"ControlOrMeta+Shift+PageDown"` \| `"ControlOrMeta+Shift+ArrowUp"` \| `"ControlOrMeta+Shift+ArrowDown"` \| `"ControlOrMeta+Shift+ArrowLeft"` \| `"ControlOrMeta+Shift+ArrowRight"` \| `"ControlOrMeta+Alt+A"` \| `"ControlOrMeta+Alt+B"` \| `"ControlOrMeta+Alt+C"` \| `"ControlOrMeta+Alt+D"` \| `"ControlOrMeta+Alt+E"` \| `"ControlOrMeta+Alt+F"` \| `"ControlOrMeta+Alt+G"` \| `"ControlOrMeta+Alt+H"` \| `"ControlOrMeta+Alt+I"` \| `"ControlOrMeta+Alt+J"` \| `"ControlOrMeta+Alt+K"` \| `"ControlOrMeta+Alt+L"` \| `"ControlOrMeta+Alt+M"` \| `"ControlOrMeta+Alt+N"` \| `"ControlOrMeta+Alt+O"` \| `"ControlOrMeta+Alt+P"` \| `"ControlOrMeta+Alt+Q"` \| `"ControlOrMeta+Alt+R"` \| `"ControlOrMeta+Alt+S"` \| `"ControlOrMeta+Alt+T"` \| `"ControlOrMeta+Alt+U"` \| `"ControlOrMeta+Alt+V"` \| `"ControlOrMeta+Alt+W"` \| `"ControlOrMeta+Alt+X"` \| `"ControlOrMeta+Alt+Y"` \| `"ControlOrMeta+Alt+Z"` \| `"ControlOrMeta+Alt+0"` \| `"ControlOrMeta+Alt+1"` \| `"ControlOrMeta+Alt+2"` \| `"ControlOrMeta+Alt+3"` \| `"ControlOrMeta+Alt+4"` \| `"ControlOrMeta+Alt+5"` \| `"ControlOrMeta+Alt+6"` \| `"ControlOrMeta+Alt+7"` \| `"ControlOrMeta+Alt+8"` \| `"ControlOrMeta+Alt+9"` \| `"ControlOrMeta+Alt+F1"` \| `"ControlOrMeta+Alt+F2"` \| `"ControlOrMeta+Alt+F3"` \| `"ControlOrMeta+Alt+F4"` \| `"ControlOrMeta+Alt+F5"` \| `"ControlOrMeta+Alt+F6"` \| `"ControlOrMeta+Alt+F7"` \| `"ControlOrMeta+Alt+F8"` \| `"ControlOrMeta+Alt+F9"` \| `"ControlOrMeta+Alt+F10"` \| `"ControlOrMeta+Alt+F11"` \| `"ControlOrMeta+Alt+F12"` \| `"ControlOrMeta+Alt+Enter"` \| `"ControlOrMeta+Alt+Escape"` \| `"ControlOrMeta+Alt+Tab"` \| `"ControlOrMeta+Alt+Space"` \| `"ControlOrMeta+Alt+Backspace"` \| `"ControlOrMeta+Alt+Delete"` \| `"ControlOrMeta+Alt+Insert"` \| `"ControlOrMeta+Alt+Home"` \| `"ControlOrMeta+Alt+End"` \| `"ControlOrMeta+Alt+PageUp"` \| `"ControlOrMeta+Alt+PageDown"` \| `"ControlOrMeta+Alt+ArrowUp"` \| `"ControlOrMeta+Alt+ArrowDown"` \| `"ControlOrMeta+Alt+ArrowLeft"` \| `"ControlOrMeta+Alt+ArrowRight"` \| `"ControlOrMeta+Alt+Shift+A"` \| `"ControlOrMeta+Alt+Shift+B"` \| `"ControlOrMeta+Alt+Shift+C"` \| `"ControlOrMeta+Alt+Shift+D"` \| `"ControlOrMeta+Alt+Shift+E"` \| `"ControlOrMeta+Alt+Shift+F"` \| `"ControlOrMeta+Alt+Shift+G"` \| `"ControlOrMeta+Alt+Shift+H"` \| `"ControlOrMeta+Alt+Shift+I"` \| `"ControlOrMeta+Alt+Shift+J"` \| `"ControlOrMeta+Alt+Shift+K"` \| `"ControlOrMeta+Alt+Shift+L"` \| `"ControlOrMeta+Alt+Shift+M"` \| `"ControlOrMeta+Alt+Shift+N"` \| `"ControlOrMeta+Alt+Shift+O"` \| `"ControlOrMeta+Alt+Shift+P"` \| `"ControlOrMeta+Alt+Shift+Q"` \| `"ControlOrMeta+Alt+Shift+R"` \| `"ControlOrMeta+Alt+Shift+S"` \| `"ControlOrMeta+Alt+Shift+T"` \| `"ControlOrMeta+Alt+Shift+U"` \| `"ControlOrMeta+Alt+Shift+V"` \| `"ControlOrMeta+Alt+Shift+W"` \| `"ControlOrMeta+Alt+Shift+X"` \| `"ControlOrMeta+Alt+Shift+Y"` \| `"ControlOrMeta+Alt+Shift+Z"` \| `"ControlOrMeta+Alt+Shift+0"` \| `"ControlOrMeta+Alt+Shift+1"` \| `"ControlOrMeta+Alt+Shift+2"` \| `"ControlOrMeta+Alt+Shift+3"` \| `"ControlOrMeta+Alt+Shift+4"` \| `"ControlOrMeta+Alt+Shift+5"` \| `"ControlOrMeta+Alt+Shift+6"` \| `"ControlOrMeta+Alt+Shift+7"` \| `"ControlOrMeta+Alt+Shift+8"` \| `"ControlOrMeta+Alt+Shift+9"` \| `"ControlOrMeta+Alt+Shift+F1"` \| `"ControlOrMeta+Alt+Shift+F2"` \| `"ControlOrMeta+Alt+Shift+F3"` \| `"ControlOrMeta+Alt+Shift+F4"` \| `"ControlOrMeta+Alt+Shift+F5"` \| `"ControlOrMeta+Alt+Shift+F6"` \| `"ControlOrMeta+Alt+Shift+F7"` \| `"ControlOrMeta+Alt+Shift+F8"` \| `"ControlOrMeta+Alt+Shift+F9"` \| `"ControlOrMeta+Alt+Shift+F10"` \| `"ControlOrMeta+Alt+Shift+F11"` \| `"ControlOrMeta+Alt+Shift+F12"` \| `"ControlOrMeta+Alt+Shift+Enter"` \| `"ControlOrMeta+Alt+Shift+Escape"` \| `"ControlOrMeta+Alt+Shift+Tab"` \| `"ControlOrMeta+Alt+Shift+Space"` \| `"ControlOrMeta+Alt+Shift+Backspace"` \| `"ControlOrMeta+Alt+Shift+Delete"` \| `"ControlOrMeta+Alt+Shift+Insert"` \| `"ControlOrMeta+Alt+Shift+Home"` \| `"ControlOrMeta+Alt+Shift+End"` \| `"ControlOrMeta+Alt+Shift+PageUp"` \| `"ControlOrMeta+Alt+Shift+PageDown"` \| `"ControlOrMeta+Alt+Shift+ArrowUp"` \| `"ControlOrMeta+Alt+Shift+ArrowDown"` \| `"ControlOrMeta+Alt+Shift+ArrowLeft"` \| `"ControlOrMeta+Alt+Shift+ArrowRight"`

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onKeyDown`](IElement.md#onkeydown)

#### Call Signature

> **onKeyDown**\<`S`\>(`selector`, `shortcut`, `handler`): [`IEventListener`](IEventListener.md)

The same, in the elements that `selector` finds, e.g. `onKeyDown("input", "Enter", save)`.

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

###### shortcut

[`ShortcutKey`](../type-aliases/ShortcutKey.md) \| `"Control+A"` \| `"Control+B"` \| `"Control+C"` \| `"Control+D"` \| `"Control+E"` \| `"Control+F"` \| `"Control+G"` \| `"Control+H"` \| `"Control+I"` \| `"Control+J"` \| `"Control+K"` \| `"Control+L"` \| `"Control+M"` \| `"Control+N"` \| `"Control+O"` \| `"Control+P"` \| `"Control+Q"` \| `"Control+R"` \| `"Control+S"` \| `"Control+T"` \| `"Control+U"` \| `"Control+V"` \| `"Control+W"` \| `"Control+X"` \| `"Control+Y"` \| `"Control+Z"` \| `"Control+0"` \| `"Control+1"` \| `"Control+2"` \| `"Control+3"` \| `"Control+4"` \| `"Control+5"` \| `"Control+6"` \| `"Control+7"` \| `"Control+8"` \| `"Control+9"` \| `"Control+F1"` \| `"Control+F2"` \| `"Control+F3"` \| `"Control+F4"` \| `"Control+F5"` \| `"Control+F6"` \| `"Control+F7"` \| `"Control+F8"` \| `"Control+F9"` \| `"Control+F10"` \| `"Control+F11"` \| `"Control+F12"` \| `"Control+Enter"` \| `"Control+Escape"` \| `"Control+Tab"` \| `"Control+Space"` \| `"Control+Backspace"` \| `"Control+Delete"` \| `"Control+Insert"` \| `"Control+Home"` \| `"Control+End"` \| `"Control+PageUp"` \| `"Control+PageDown"` \| `"Control+ArrowUp"` \| `"Control+ArrowDown"` \| `"Control+ArrowLeft"` \| `"Control+ArrowRight"` \| `"Meta+A"` \| `"Meta+B"` \| `"Meta+C"` \| `"Meta+D"` \| `"Meta+E"` \| `"Meta+F"` \| `"Meta+G"` \| `"Meta+H"` \| `"Meta+I"` \| `"Meta+J"` \| `"Meta+K"` \| `"Meta+L"` \| `"Meta+M"` \| `"Meta+N"` \| `"Meta+O"` \| `"Meta+P"` \| `"Meta+Q"` \| `"Meta+R"` \| `"Meta+S"` \| `"Meta+T"` \| `"Meta+U"` \| `"Meta+V"` \| `"Meta+W"` \| `"Meta+X"` \| `"Meta+Y"` \| `"Meta+Z"` \| `"Meta+0"` \| `"Meta+1"` \| `"Meta+2"` \| `"Meta+3"` \| `"Meta+4"` \| `"Meta+5"` \| `"Meta+6"` \| `"Meta+7"` \| `"Meta+8"` \| `"Meta+9"` \| `"Meta+F1"` \| `"Meta+F2"` \| `"Meta+F3"` \| `"Meta+F4"` \| `"Meta+F5"` \| `"Meta+F6"` \| `"Meta+F7"` \| `"Meta+F8"` \| `"Meta+F9"` \| `"Meta+F10"` \| `"Meta+F11"` \| `"Meta+F12"` \| `"Meta+Enter"` \| `"Meta+Escape"` \| `"Meta+Tab"` \| `"Meta+Space"` \| `"Meta+Backspace"` \| `"Meta+Delete"` \| `"Meta+Insert"` \| `"Meta+Home"` \| `"Meta+End"` \| `"Meta+PageUp"` \| `"Meta+PageDown"` \| `"Meta+ArrowUp"` \| `"Meta+ArrowDown"` \| `"Meta+ArrowLeft"` \| `"Meta+ArrowRight"` \| `"ControlOrMeta+A"` \| `"ControlOrMeta+B"` \| `"ControlOrMeta+C"` \| `"ControlOrMeta+D"` \| `"ControlOrMeta+E"` \| `"ControlOrMeta+F"` \| `"ControlOrMeta+G"` \| `"ControlOrMeta+H"` \| `"ControlOrMeta+I"` \| `"ControlOrMeta+J"` \| `"ControlOrMeta+K"` \| `"ControlOrMeta+L"` \| `"ControlOrMeta+M"` \| `"ControlOrMeta+N"` \| `"ControlOrMeta+O"` \| `"ControlOrMeta+P"` \| `"ControlOrMeta+Q"` \| `"ControlOrMeta+R"` \| `"ControlOrMeta+S"` \| `"ControlOrMeta+T"` \| `"ControlOrMeta+U"` \| `"ControlOrMeta+V"` \| `"ControlOrMeta+W"` \| `"ControlOrMeta+X"` \| `"ControlOrMeta+Y"` \| `"ControlOrMeta+Z"` \| `"ControlOrMeta+0"` \| `"ControlOrMeta+1"` \| `"ControlOrMeta+2"` \| `"ControlOrMeta+3"` \| `"ControlOrMeta+4"` \| `"ControlOrMeta+5"` \| `"ControlOrMeta+6"` \| `"ControlOrMeta+7"` \| `"ControlOrMeta+8"` \| `"ControlOrMeta+9"` \| `"ControlOrMeta+F1"` \| `"ControlOrMeta+F2"` \| `"ControlOrMeta+F3"` \| `"ControlOrMeta+F4"` \| `"ControlOrMeta+F5"` \| `"ControlOrMeta+F6"` \| `"ControlOrMeta+F7"` \| `"ControlOrMeta+F8"` \| `"ControlOrMeta+F9"` \| `"ControlOrMeta+F10"` \| `"ControlOrMeta+F11"` \| `"ControlOrMeta+F12"` \| `"ControlOrMeta+Enter"` \| `"ControlOrMeta+Escape"` \| `"ControlOrMeta+Tab"` \| `"ControlOrMeta+Space"` \| `"ControlOrMeta+Backspace"` \| `"ControlOrMeta+Delete"` \| `"ControlOrMeta+Insert"` \| `"ControlOrMeta+Home"` \| `"ControlOrMeta+End"` \| `"ControlOrMeta+PageUp"` \| `"ControlOrMeta+PageDown"` \| `"ControlOrMeta+ArrowUp"` \| `"ControlOrMeta+ArrowDown"` \| `"ControlOrMeta+ArrowLeft"` \| `"ControlOrMeta+ArrowRight"` \| `"Alt+A"` \| `"Alt+B"` \| `"Alt+C"` \| `"Alt+D"` \| `"Alt+E"` \| `"Alt+F"` \| `"Alt+G"` \| `"Alt+H"` \| `"Alt+I"` \| `"Alt+J"` \| `"Alt+K"` \| `"Alt+L"` \| `"Alt+M"` \| `"Alt+N"` \| `"Alt+O"` \| `"Alt+P"` \| `"Alt+Q"` \| `"Alt+R"` \| `"Alt+S"` \| `"Alt+T"` \| `"Alt+U"` \| `"Alt+V"` \| `"Alt+W"` \| `"Alt+X"` \| `"Alt+Y"` \| `"Alt+Z"` \| `"Alt+0"` \| `"Alt+1"` \| `"Alt+2"` \| `"Alt+3"` \| `"Alt+4"` \| `"Alt+5"` \| `"Alt+6"` \| `"Alt+7"` \| `"Alt+8"` \| `"Alt+9"` \| `"Alt+F1"` \| `"Alt+F2"` \| `"Alt+F3"` \| `"Alt+F4"` \| `"Alt+F5"` \| `"Alt+F6"` \| `"Alt+F7"` \| `"Alt+F8"` \| `"Alt+F9"` \| `"Alt+F10"` \| `"Alt+F11"` \| `"Alt+F12"` \| `"Alt+Enter"` \| `"Alt+Escape"` \| `"Alt+Tab"` \| `"Alt+Space"` \| `"Alt+Backspace"` \| `"Alt+Delete"` \| `"Alt+Insert"` \| `"Alt+Home"` \| `"Alt+End"` \| `"Alt+PageUp"` \| `"Alt+PageDown"` \| `"Alt+ArrowUp"` \| `"Alt+ArrowDown"` \| `"Alt+ArrowLeft"` \| `"Alt+ArrowRight"` \| `"Shift+A"` \| `"Shift+B"` \| `"Shift+C"` \| `"Shift+D"` \| `"Shift+E"` \| `"Shift+F"` \| `"Shift+G"` \| `"Shift+H"` \| `"Shift+I"` \| `"Shift+J"` \| `"Shift+K"` \| `"Shift+L"` \| `"Shift+M"` \| `"Shift+N"` \| `"Shift+O"` \| `"Shift+P"` \| `"Shift+Q"` \| `"Shift+R"` \| `"Shift+S"` \| `"Shift+T"` \| `"Shift+U"` \| `"Shift+V"` \| `"Shift+W"` \| `"Shift+X"` \| `"Shift+Y"` \| `"Shift+Z"` \| `"Shift+0"` \| `"Shift+1"` \| `"Shift+2"` \| `"Shift+3"` \| `"Shift+4"` \| `"Shift+5"` \| `"Shift+6"` \| `"Shift+7"` \| `"Shift+8"` \| `"Shift+9"` \| `"Shift+F1"` \| `"Shift+F2"` \| `"Shift+F3"` \| `"Shift+F4"` \| `"Shift+F5"` \| `"Shift+F6"` \| `"Shift+F7"` \| `"Shift+F8"` \| `"Shift+F9"` \| `"Shift+F10"` \| `"Shift+F11"` \| `"Shift+F12"` \| `"Shift+Enter"` \| `"Shift+Escape"` \| `"Shift+Tab"` \| `"Shift+Space"` \| `"Shift+Backspace"` \| `"Shift+Delete"` \| `"Shift+Insert"` \| `"Shift+Home"` \| `"Shift+End"` \| `"Shift+PageUp"` \| `"Shift+PageDown"` \| `"Shift+ArrowUp"` \| `"Shift+ArrowDown"` \| `"Shift+ArrowLeft"` \| `"Shift+ArrowRight"` \| `"Alt+Shift+A"` \| `"Alt+Shift+B"` \| `"Alt+Shift+C"` \| `"Alt+Shift+D"` \| `"Alt+Shift+E"` \| `"Alt+Shift+F"` \| `"Alt+Shift+G"` \| `"Alt+Shift+H"` \| `"Alt+Shift+I"` \| `"Alt+Shift+J"` \| `"Alt+Shift+K"` \| `"Alt+Shift+L"` \| `"Alt+Shift+M"` \| `"Alt+Shift+N"` \| `"Alt+Shift+O"` \| `"Alt+Shift+P"` \| `"Alt+Shift+Q"` \| `"Alt+Shift+R"` \| `"Alt+Shift+S"` \| `"Alt+Shift+T"` \| `"Alt+Shift+U"` \| `"Alt+Shift+V"` \| `"Alt+Shift+W"` \| `"Alt+Shift+X"` \| `"Alt+Shift+Y"` \| `"Alt+Shift+Z"` \| `"Alt+Shift+0"` \| `"Alt+Shift+1"` \| `"Alt+Shift+2"` \| `"Alt+Shift+3"` \| `"Alt+Shift+4"` \| `"Alt+Shift+5"` \| `"Alt+Shift+6"` \| `"Alt+Shift+7"` \| `"Alt+Shift+8"` \| `"Alt+Shift+9"` \| `"Alt+Shift+F1"` \| `"Alt+Shift+F2"` \| `"Alt+Shift+F3"` \| `"Alt+Shift+F4"` \| `"Alt+Shift+F5"` \| `"Alt+Shift+F6"` \| `"Alt+Shift+F7"` \| `"Alt+Shift+F8"` \| `"Alt+Shift+F9"` \| `"Alt+Shift+F10"` \| `"Alt+Shift+F11"` \| `"Alt+Shift+F12"` \| `"Alt+Shift+Enter"` \| `"Alt+Shift+Escape"` \| `"Alt+Shift+Tab"` \| `"Alt+Shift+Space"` \| `"Alt+Shift+Backspace"` \| `"Alt+Shift+Delete"` \| `"Alt+Shift+Insert"` \| `"Alt+Shift+Home"` \| `"Alt+Shift+End"` \| `"Alt+Shift+PageUp"` \| `"Alt+Shift+PageDown"` \| `"Alt+Shift+ArrowUp"` \| `"Alt+Shift+ArrowDown"` \| `"Alt+Shift+ArrowLeft"` \| `"Alt+Shift+ArrowRight"` \| `"Control+Shift+A"` \| `"Control+Shift+B"` \| `"Control+Shift+C"` \| `"Control+Shift+D"` \| `"Control+Shift+E"` \| `"Control+Shift+F"` \| `"Control+Shift+G"` \| `"Control+Shift+H"` \| `"Control+Shift+I"` \| `"Control+Shift+J"` \| `"Control+Shift+K"` \| `"Control+Shift+L"` \| `"Control+Shift+M"` \| `"Control+Shift+N"` \| `"Control+Shift+O"` \| `"Control+Shift+P"` \| `"Control+Shift+Q"` \| `"Control+Shift+R"` \| `"Control+Shift+S"` \| `"Control+Shift+T"` \| `"Control+Shift+U"` \| `"Control+Shift+V"` \| `"Control+Shift+W"` \| `"Control+Shift+X"` \| `"Control+Shift+Y"` \| `"Control+Shift+Z"` \| `"Control+Shift+0"` \| `"Control+Shift+1"` \| `"Control+Shift+2"` \| `"Control+Shift+3"` \| `"Control+Shift+4"` \| `"Control+Shift+5"` \| `"Control+Shift+6"` \| `"Control+Shift+7"` \| `"Control+Shift+8"` \| `"Control+Shift+9"` \| `"Control+Shift+F1"` \| `"Control+Shift+F2"` \| `"Control+Shift+F3"` \| `"Control+Shift+F4"` \| `"Control+Shift+F5"` \| `"Control+Shift+F6"` \| `"Control+Shift+F7"` \| `"Control+Shift+F8"` \| `"Control+Shift+F9"` \| `"Control+Shift+F10"` \| `"Control+Shift+F11"` \| `"Control+Shift+F12"` \| `"Control+Shift+Enter"` \| `"Control+Shift+Escape"` \| `"Control+Shift+Tab"` \| `"Control+Shift+Space"` \| `"Control+Shift+Backspace"` \| `"Control+Shift+Delete"` \| `"Control+Shift+Insert"` \| `"Control+Shift+Home"` \| `"Control+Shift+End"` \| `"Control+Shift+PageUp"` \| `"Control+Shift+PageDown"` \| `"Control+Shift+ArrowUp"` \| `"Control+Shift+ArrowDown"` \| `"Control+Shift+ArrowLeft"` \| `"Control+Shift+ArrowRight"` \| `"Control+Alt+A"` \| `"Control+Alt+B"` \| `"Control+Alt+C"` \| `"Control+Alt+D"` \| `"Control+Alt+E"` \| `"Control+Alt+F"` \| `"Control+Alt+G"` \| `"Control+Alt+H"` \| `"Control+Alt+I"` \| `"Control+Alt+J"` \| `"Control+Alt+K"` \| `"Control+Alt+L"` \| `"Control+Alt+M"` \| `"Control+Alt+N"` \| `"Control+Alt+O"` \| `"Control+Alt+P"` \| `"Control+Alt+Q"` \| `"Control+Alt+R"` \| `"Control+Alt+S"` \| `"Control+Alt+T"` \| `"Control+Alt+U"` \| `"Control+Alt+V"` \| `"Control+Alt+W"` \| `"Control+Alt+X"` \| `"Control+Alt+Y"` \| `"Control+Alt+Z"` \| `"Control+Alt+0"` \| `"Control+Alt+1"` \| `"Control+Alt+2"` \| `"Control+Alt+3"` \| `"Control+Alt+4"` \| `"Control+Alt+5"` \| `"Control+Alt+6"` \| `"Control+Alt+7"` \| `"Control+Alt+8"` \| `"Control+Alt+9"` \| `"Control+Alt+F1"` \| `"Control+Alt+F2"` \| `"Control+Alt+F3"` \| `"Control+Alt+F4"` \| `"Control+Alt+F5"` \| `"Control+Alt+F6"` \| `"Control+Alt+F7"` \| `"Control+Alt+F8"` \| `"Control+Alt+F9"` \| `"Control+Alt+F10"` \| `"Control+Alt+F11"` \| `"Control+Alt+F12"` \| `"Control+Alt+Enter"` \| `"Control+Alt+Escape"` \| `"Control+Alt+Tab"` \| `"Control+Alt+Space"` \| `"Control+Alt+Backspace"` \| `"Control+Alt+Delete"` \| `"Control+Alt+Insert"` \| `"Control+Alt+Home"` \| `"Control+Alt+End"` \| `"Control+Alt+PageUp"` \| `"Control+Alt+PageDown"` \| `"Control+Alt+ArrowUp"` \| `"Control+Alt+ArrowDown"` \| `"Control+Alt+ArrowLeft"` \| `"Control+Alt+ArrowRight"` \| `"Control+Alt+Shift+A"` \| `"Control+Alt+Shift+B"` \| `"Control+Alt+Shift+C"` \| `"Control+Alt+Shift+D"` \| `"Control+Alt+Shift+E"` \| `"Control+Alt+Shift+F"` \| `"Control+Alt+Shift+G"` \| `"Control+Alt+Shift+H"` \| `"Control+Alt+Shift+I"` \| `"Control+Alt+Shift+J"` \| `"Control+Alt+Shift+K"` \| `"Control+Alt+Shift+L"` \| `"Control+Alt+Shift+M"` \| `"Control+Alt+Shift+N"` \| `"Control+Alt+Shift+O"` \| `"Control+Alt+Shift+P"` \| `"Control+Alt+Shift+Q"` \| `"Control+Alt+Shift+R"` \| `"Control+Alt+Shift+S"` \| `"Control+Alt+Shift+T"` \| `"Control+Alt+Shift+U"` \| `"Control+Alt+Shift+V"` \| `"Control+Alt+Shift+W"` \| `"Control+Alt+Shift+X"` \| `"Control+Alt+Shift+Y"` \| `"Control+Alt+Shift+Z"` \| `"Control+Alt+Shift+0"` \| `"Control+Alt+Shift+1"` \| `"Control+Alt+Shift+2"` \| `"Control+Alt+Shift+3"` \| `"Control+Alt+Shift+4"` \| `"Control+Alt+Shift+5"` \| `"Control+Alt+Shift+6"` \| `"Control+Alt+Shift+7"` \| `"Control+Alt+Shift+8"` \| `"Control+Alt+Shift+9"` \| `"Control+Alt+Shift+F1"` \| `"Control+Alt+Shift+F2"` \| `"Control+Alt+Shift+F3"` \| `"Control+Alt+Shift+F4"` \| `"Control+Alt+Shift+F5"` \| `"Control+Alt+Shift+F6"` \| `"Control+Alt+Shift+F7"` \| `"Control+Alt+Shift+F8"` \| `"Control+Alt+Shift+F9"` \| `"Control+Alt+Shift+F10"` \| `"Control+Alt+Shift+F11"` \| `"Control+Alt+Shift+F12"` \| `"Control+Alt+Shift+Enter"` \| `"Control+Alt+Shift+Escape"` \| `"Control+Alt+Shift+Tab"` \| `"Control+Alt+Shift+Space"` \| `"Control+Alt+Shift+Backspace"` \| `"Control+Alt+Shift+Delete"` \| `"Control+Alt+Shift+Insert"` \| `"Control+Alt+Shift+Home"` \| `"Control+Alt+Shift+End"` \| `"Control+Alt+Shift+PageUp"` \| `"Control+Alt+Shift+PageDown"` \| `"Control+Alt+Shift+ArrowUp"` \| `"Control+Alt+Shift+ArrowDown"` \| `"Control+Alt+Shift+ArrowLeft"` \| `"Control+Alt+Shift+ArrowRight"` \| `"Meta+Shift+A"` \| `"Meta+Shift+B"` \| `"Meta+Shift+C"` \| `"Meta+Shift+D"` \| `"Meta+Shift+E"` \| `"Meta+Shift+F"` \| `"Meta+Shift+G"` \| `"Meta+Shift+H"` \| `"Meta+Shift+I"` \| `"Meta+Shift+J"` \| `"Meta+Shift+K"` \| `"Meta+Shift+L"` \| `"Meta+Shift+M"` \| `"Meta+Shift+N"` \| `"Meta+Shift+O"` \| `"Meta+Shift+P"` \| `"Meta+Shift+Q"` \| `"Meta+Shift+R"` \| `"Meta+Shift+S"` \| `"Meta+Shift+T"` \| `"Meta+Shift+U"` \| `"Meta+Shift+V"` \| `"Meta+Shift+W"` \| `"Meta+Shift+X"` \| `"Meta+Shift+Y"` \| `"Meta+Shift+Z"` \| `"Meta+Shift+0"` \| `"Meta+Shift+1"` \| `"Meta+Shift+2"` \| `"Meta+Shift+3"` \| `"Meta+Shift+4"` \| `"Meta+Shift+5"` \| `"Meta+Shift+6"` \| `"Meta+Shift+7"` \| `"Meta+Shift+8"` \| `"Meta+Shift+9"` \| `"Meta+Shift+F1"` \| `"Meta+Shift+F2"` \| `"Meta+Shift+F3"` \| `"Meta+Shift+F4"` \| `"Meta+Shift+F5"` \| `"Meta+Shift+F6"` \| `"Meta+Shift+F7"` \| `"Meta+Shift+F8"` \| `"Meta+Shift+F9"` \| `"Meta+Shift+F10"` \| `"Meta+Shift+F11"` \| `"Meta+Shift+F12"` \| `"Meta+Shift+Enter"` \| `"Meta+Shift+Escape"` \| `"Meta+Shift+Tab"` \| `"Meta+Shift+Space"` \| `"Meta+Shift+Backspace"` \| `"Meta+Shift+Delete"` \| `"Meta+Shift+Insert"` \| `"Meta+Shift+Home"` \| `"Meta+Shift+End"` \| `"Meta+Shift+PageUp"` \| `"Meta+Shift+PageDown"` \| `"Meta+Shift+ArrowUp"` \| `"Meta+Shift+ArrowDown"` \| `"Meta+Shift+ArrowLeft"` \| `"Meta+Shift+ArrowRight"` \| `"Meta+Alt+A"` \| `"Meta+Alt+B"` \| `"Meta+Alt+C"` \| `"Meta+Alt+D"` \| `"Meta+Alt+E"` \| `"Meta+Alt+F"` \| `"Meta+Alt+G"` \| `"Meta+Alt+H"` \| `"Meta+Alt+I"` \| `"Meta+Alt+J"` \| `"Meta+Alt+K"` \| `"Meta+Alt+L"` \| `"Meta+Alt+M"` \| `"Meta+Alt+N"` \| `"Meta+Alt+O"` \| `"Meta+Alt+P"` \| `"Meta+Alt+Q"` \| `"Meta+Alt+R"` \| `"Meta+Alt+S"` \| `"Meta+Alt+T"` \| `"Meta+Alt+U"` \| `"Meta+Alt+V"` \| `"Meta+Alt+W"` \| `"Meta+Alt+X"` \| `"Meta+Alt+Y"` \| `"Meta+Alt+Z"` \| `"Meta+Alt+0"` \| `"Meta+Alt+1"` \| `"Meta+Alt+2"` \| `"Meta+Alt+3"` \| `"Meta+Alt+4"` \| `"Meta+Alt+5"` \| `"Meta+Alt+6"` \| `"Meta+Alt+7"` \| `"Meta+Alt+8"` \| `"Meta+Alt+9"` \| `"Meta+Alt+F1"` \| `"Meta+Alt+F2"` \| `"Meta+Alt+F3"` \| `"Meta+Alt+F4"` \| `"Meta+Alt+F5"` \| `"Meta+Alt+F6"` \| `"Meta+Alt+F7"` \| `"Meta+Alt+F8"` \| `"Meta+Alt+F9"` \| `"Meta+Alt+F10"` \| `"Meta+Alt+F11"` \| `"Meta+Alt+F12"` \| `"Meta+Alt+Enter"` \| `"Meta+Alt+Escape"` \| `"Meta+Alt+Tab"` \| `"Meta+Alt+Space"` \| `"Meta+Alt+Backspace"` \| `"Meta+Alt+Delete"` \| `"Meta+Alt+Insert"` \| `"Meta+Alt+Home"` \| `"Meta+Alt+End"` \| `"Meta+Alt+PageUp"` \| `"Meta+Alt+PageDown"` \| `"Meta+Alt+ArrowUp"` \| `"Meta+Alt+ArrowDown"` \| `"Meta+Alt+ArrowLeft"` \| `"Meta+Alt+ArrowRight"` \| `"Meta+Alt+Shift+A"` \| `"Meta+Alt+Shift+B"` \| `"Meta+Alt+Shift+C"` \| `"Meta+Alt+Shift+D"` \| `"Meta+Alt+Shift+E"` \| `"Meta+Alt+Shift+F"` \| `"Meta+Alt+Shift+G"` \| `"Meta+Alt+Shift+H"` \| `"Meta+Alt+Shift+I"` \| `"Meta+Alt+Shift+J"` \| `"Meta+Alt+Shift+K"` \| `"Meta+Alt+Shift+L"` \| `"Meta+Alt+Shift+M"` \| `"Meta+Alt+Shift+N"` \| `"Meta+Alt+Shift+O"` \| `"Meta+Alt+Shift+P"` \| `"Meta+Alt+Shift+Q"` \| `"Meta+Alt+Shift+R"` \| `"Meta+Alt+Shift+S"` \| `"Meta+Alt+Shift+T"` \| `"Meta+Alt+Shift+U"` \| `"Meta+Alt+Shift+V"` \| `"Meta+Alt+Shift+W"` \| `"Meta+Alt+Shift+X"` \| `"Meta+Alt+Shift+Y"` \| `"Meta+Alt+Shift+Z"` \| `"Meta+Alt+Shift+0"` \| `"Meta+Alt+Shift+1"` \| `"Meta+Alt+Shift+2"` \| `"Meta+Alt+Shift+3"` \| `"Meta+Alt+Shift+4"` \| `"Meta+Alt+Shift+5"` \| `"Meta+Alt+Shift+6"` \| `"Meta+Alt+Shift+7"` \| `"Meta+Alt+Shift+8"` \| `"Meta+Alt+Shift+9"` \| `"Meta+Alt+Shift+F1"` \| `"Meta+Alt+Shift+F2"` \| `"Meta+Alt+Shift+F3"` \| `"Meta+Alt+Shift+F4"` \| `"Meta+Alt+Shift+F5"` \| `"Meta+Alt+Shift+F6"` \| `"Meta+Alt+Shift+F7"` \| `"Meta+Alt+Shift+F8"` \| `"Meta+Alt+Shift+F9"` \| `"Meta+Alt+Shift+F10"` \| `"Meta+Alt+Shift+F11"` \| `"Meta+Alt+Shift+F12"` \| `"Meta+Alt+Shift+Enter"` \| `"Meta+Alt+Shift+Escape"` \| `"Meta+Alt+Shift+Tab"` \| `"Meta+Alt+Shift+Space"` \| `"Meta+Alt+Shift+Backspace"` \| `"Meta+Alt+Shift+Delete"` \| `"Meta+Alt+Shift+Insert"` \| `"Meta+Alt+Shift+Home"` \| `"Meta+Alt+Shift+End"` \| `"Meta+Alt+Shift+PageUp"` \| `"Meta+Alt+Shift+PageDown"` \| `"Meta+Alt+Shift+ArrowUp"` \| `"Meta+Alt+Shift+ArrowDown"` \| `"Meta+Alt+Shift+ArrowLeft"` \| `"Meta+Alt+Shift+ArrowRight"` \| `"ControlOrMeta+Shift+A"` \| `"ControlOrMeta+Shift+B"` \| `"ControlOrMeta+Shift+C"` \| `"ControlOrMeta+Shift+D"` \| `"ControlOrMeta+Shift+E"` \| `"ControlOrMeta+Shift+F"` \| `"ControlOrMeta+Shift+G"` \| `"ControlOrMeta+Shift+H"` \| `"ControlOrMeta+Shift+I"` \| `"ControlOrMeta+Shift+J"` \| `"ControlOrMeta+Shift+K"` \| `"ControlOrMeta+Shift+L"` \| `"ControlOrMeta+Shift+M"` \| `"ControlOrMeta+Shift+N"` \| `"ControlOrMeta+Shift+O"` \| `"ControlOrMeta+Shift+P"` \| `"ControlOrMeta+Shift+Q"` \| `"ControlOrMeta+Shift+R"` \| `"ControlOrMeta+Shift+S"` \| `"ControlOrMeta+Shift+T"` \| `"ControlOrMeta+Shift+U"` \| `"ControlOrMeta+Shift+V"` \| `"ControlOrMeta+Shift+W"` \| `"ControlOrMeta+Shift+X"` \| `"ControlOrMeta+Shift+Y"` \| `"ControlOrMeta+Shift+Z"` \| `"ControlOrMeta+Shift+0"` \| `"ControlOrMeta+Shift+1"` \| `"ControlOrMeta+Shift+2"` \| `"ControlOrMeta+Shift+3"` \| `"ControlOrMeta+Shift+4"` \| `"ControlOrMeta+Shift+5"` \| `"ControlOrMeta+Shift+6"` \| `"ControlOrMeta+Shift+7"` \| `"ControlOrMeta+Shift+8"` \| `"ControlOrMeta+Shift+9"` \| `"ControlOrMeta+Shift+F1"` \| `"ControlOrMeta+Shift+F2"` \| `"ControlOrMeta+Shift+F3"` \| `"ControlOrMeta+Shift+F4"` \| `"ControlOrMeta+Shift+F5"` \| `"ControlOrMeta+Shift+F6"` \| `"ControlOrMeta+Shift+F7"` \| `"ControlOrMeta+Shift+F8"` \| `"ControlOrMeta+Shift+F9"` \| `"ControlOrMeta+Shift+F10"` \| `"ControlOrMeta+Shift+F11"` \| `"ControlOrMeta+Shift+F12"` \| `"ControlOrMeta+Shift+Enter"` \| `"ControlOrMeta+Shift+Escape"` \| `"ControlOrMeta+Shift+Tab"` \| `"ControlOrMeta+Shift+Space"` \| `"ControlOrMeta+Shift+Backspace"` \| `"ControlOrMeta+Shift+Delete"` \| `"ControlOrMeta+Shift+Insert"` \| `"ControlOrMeta+Shift+Home"` \| `"ControlOrMeta+Shift+End"` \| `"ControlOrMeta+Shift+PageUp"` \| `"ControlOrMeta+Shift+PageDown"` \| `"ControlOrMeta+Shift+ArrowUp"` \| `"ControlOrMeta+Shift+ArrowDown"` \| `"ControlOrMeta+Shift+ArrowLeft"` \| `"ControlOrMeta+Shift+ArrowRight"` \| `"ControlOrMeta+Alt+A"` \| `"ControlOrMeta+Alt+B"` \| `"ControlOrMeta+Alt+C"` \| `"ControlOrMeta+Alt+D"` \| `"ControlOrMeta+Alt+E"` \| `"ControlOrMeta+Alt+F"` \| `"ControlOrMeta+Alt+G"` \| `"ControlOrMeta+Alt+H"` \| `"ControlOrMeta+Alt+I"` \| `"ControlOrMeta+Alt+J"` \| `"ControlOrMeta+Alt+K"` \| `"ControlOrMeta+Alt+L"` \| `"ControlOrMeta+Alt+M"` \| `"ControlOrMeta+Alt+N"` \| `"ControlOrMeta+Alt+O"` \| `"ControlOrMeta+Alt+P"` \| `"ControlOrMeta+Alt+Q"` \| `"ControlOrMeta+Alt+R"` \| `"ControlOrMeta+Alt+S"` \| `"ControlOrMeta+Alt+T"` \| `"ControlOrMeta+Alt+U"` \| `"ControlOrMeta+Alt+V"` \| `"ControlOrMeta+Alt+W"` \| `"ControlOrMeta+Alt+X"` \| `"ControlOrMeta+Alt+Y"` \| `"ControlOrMeta+Alt+Z"` \| `"ControlOrMeta+Alt+0"` \| `"ControlOrMeta+Alt+1"` \| `"ControlOrMeta+Alt+2"` \| `"ControlOrMeta+Alt+3"` \| `"ControlOrMeta+Alt+4"` \| `"ControlOrMeta+Alt+5"` \| `"ControlOrMeta+Alt+6"` \| `"ControlOrMeta+Alt+7"` \| `"ControlOrMeta+Alt+8"` \| `"ControlOrMeta+Alt+9"` \| `"ControlOrMeta+Alt+F1"` \| `"ControlOrMeta+Alt+F2"` \| `"ControlOrMeta+Alt+F3"` \| `"ControlOrMeta+Alt+F4"` \| `"ControlOrMeta+Alt+F5"` \| `"ControlOrMeta+Alt+F6"` \| `"ControlOrMeta+Alt+F7"` \| `"ControlOrMeta+Alt+F8"` \| `"ControlOrMeta+Alt+F9"` \| `"ControlOrMeta+Alt+F10"` \| `"ControlOrMeta+Alt+F11"` \| `"ControlOrMeta+Alt+F12"` \| `"ControlOrMeta+Alt+Enter"` \| `"ControlOrMeta+Alt+Escape"` \| `"ControlOrMeta+Alt+Tab"` \| `"ControlOrMeta+Alt+Space"` \| `"ControlOrMeta+Alt+Backspace"` \| `"ControlOrMeta+Alt+Delete"` \| `"ControlOrMeta+Alt+Insert"` \| `"ControlOrMeta+Alt+Home"` \| `"ControlOrMeta+Alt+End"` \| `"ControlOrMeta+Alt+PageUp"` \| `"ControlOrMeta+Alt+PageDown"` \| `"ControlOrMeta+Alt+ArrowUp"` \| `"ControlOrMeta+Alt+ArrowDown"` \| `"ControlOrMeta+Alt+ArrowLeft"` \| `"ControlOrMeta+Alt+ArrowRight"` \| `"ControlOrMeta+Alt+Shift+A"` \| `"ControlOrMeta+Alt+Shift+B"` \| `"ControlOrMeta+Alt+Shift+C"` \| `"ControlOrMeta+Alt+Shift+D"` \| `"ControlOrMeta+Alt+Shift+E"` \| `"ControlOrMeta+Alt+Shift+F"` \| `"ControlOrMeta+Alt+Shift+G"` \| `"ControlOrMeta+Alt+Shift+H"` \| `"ControlOrMeta+Alt+Shift+I"` \| `"ControlOrMeta+Alt+Shift+J"` \| `"ControlOrMeta+Alt+Shift+K"` \| `"ControlOrMeta+Alt+Shift+L"` \| `"ControlOrMeta+Alt+Shift+M"` \| `"ControlOrMeta+Alt+Shift+N"` \| `"ControlOrMeta+Alt+Shift+O"` \| `"ControlOrMeta+Alt+Shift+P"` \| `"ControlOrMeta+Alt+Shift+Q"` \| `"ControlOrMeta+Alt+Shift+R"` \| `"ControlOrMeta+Alt+Shift+S"` \| `"ControlOrMeta+Alt+Shift+T"` \| `"ControlOrMeta+Alt+Shift+U"` \| `"ControlOrMeta+Alt+Shift+V"` \| `"ControlOrMeta+Alt+Shift+W"` \| `"ControlOrMeta+Alt+Shift+X"` \| `"ControlOrMeta+Alt+Shift+Y"` \| `"ControlOrMeta+Alt+Shift+Z"` \| `"ControlOrMeta+Alt+Shift+0"` \| `"ControlOrMeta+Alt+Shift+1"` \| `"ControlOrMeta+Alt+Shift+2"` \| `"ControlOrMeta+Alt+Shift+3"` \| `"ControlOrMeta+Alt+Shift+4"` \| `"ControlOrMeta+Alt+Shift+5"` \| `"ControlOrMeta+Alt+Shift+6"` \| `"ControlOrMeta+Alt+Shift+7"` \| `"ControlOrMeta+Alt+Shift+8"` \| `"ControlOrMeta+Alt+Shift+9"` \| `"ControlOrMeta+Alt+Shift+F1"` \| `"ControlOrMeta+Alt+Shift+F2"` \| `"ControlOrMeta+Alt+Shift+F3"` \| `"ControlOrMeta+Alt+Shift+F4"` \| `"ControlOrMeta+Alt+Shift+F5"` \| `"ControlOrMeta+Alt+Shift+F6"` \| `"ControlOrMeta+Alt+Shift+F7"` \| `"ControlOrMeta+Alt+Shift+F8"` \| `"ControlOrMeta+Alt+Shift+F9"` \| `"ControlOrMeta+Alt+Shift+F10"` \| `"ControlOrMeta+Alt+Shift+F11"` \| `"ControlOrMeta+Alt+Shift+F12"` \| `"ControlOrMeta+Alt+Shift+Enter"` \| `"ControlOrMeta+Alt+Shift+Escape"` \| `"ControlOrMeta+Alt+Shift+Tab"` \| `"ControlOrMeta+Alt+Shift+Space"` \| `"ControlOrMeta+Alt+Shift+Backspace"` \| `"ControlOrMeta+Alt+Shift+Delete"` \| `"ControlOrMeta+Alt+Shift+Insert"` \| `"ControlOrMeta+Alt+Shift+Home"` \| `"ControlOrMeta+Alt+Shift+End"` \| `"ControlOrMeta+Alt+Shift+PageUp"` \| `"ControlOrMeta+Alt+Shift+PageDown"` \| `"ControlOrMeta+Alt+Shift+ArrowUp"` \| `"ControlOrMeta+Alt+Shift+ArrowDown"` \| `"ControlOrMeta+Alt+Shift+ArrowLeft"` \| `"ControlOrMeta+Alt+Shift+ArrowRight"`

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onKeyDown`](IElement.md#onkeydown)

#### Call Signature

> **onKeyDown**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` for each key that goes down.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onKeyDown`](IElement.md#onkeydown)

#### Call Signature

> **onKeyDown**\<`S`\>(`selector`, `handler`): [`IEventListener`](IEventListener.md)

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onKeyDown`](IElement.md#onkeydown)

***

### onKeyUp()

#### Call Signature

> **onKeyUp**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` for each key that goes up.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onKeyUp`](IElement.md#onkeyup)

#### Call Signature

> **onKeyUp**\<`S`\>(`selector`, `handler`): [`IEventListener`](IEventListener.md)

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onKeyUp`](IElement.md#onkeyup)

***

### onOpenChanged()

> **onOpenChanged**\<`S`\>(`selector`, `handler`): [`IEventListener`](IEventListener.md)

Calls `handler` when a "details" opens or closes, whether the user or the code did it. A browser
says it a little later, and once for several changes in a row.

#### Type Parameters

##### S

`S` *extends* `string`

#### Parameters

##### selector

`DetailsSelector`\<`S`\>

##### handler

(`event`) => `void`

#### Returns

[`IEventListener`](IEventListener.md)

#### Inherited from

[`IElement`](IElement.md).[`onOpenChanged`](IElement.md#onopenchanged)

***

### onPointerDown()

#### Call Signature

> **onPointerDown**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` for each button that goes down.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onPointerDown`](IElement.md#onpointerdown)

#### Call Signature

> **onPointerDown**\<`S`\>(`selector`, `handler`): [`IEventListener`](IEventListener.md)

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onPointerDown`](IElement.md#onpointerdown)

***

### onPointerEnter()

#### Call Signature

> **onPointerEnter**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` when the pointer comes over this element, or anything inside.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onPointerEnter`](IElement.md#onpointerenter)

#### Call Signature

> **onPointerEnter**\<`S`\>(`selector`, `handler`): [`IEventListener`](IEventListener.md)

Calls `handler` when the pointer comes over the element, or anything inside.

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onPointerEnter`](IElement.md#onpointerenter)

***

### onPointerLeave()

#### Call Signature

> **onPointerLeave**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` when the pointer leaves this element, and all that is inside.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onPointerLeave`](IElement.md#onpointerleave)

#### Call Signature

> **onPointerLeave**\<`S`\>(`selector`, `handler`): [`IEventListener`](IEventListener.md)

Calls `handler` when the pointer leaves the element, and all that is inside.

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onPointerLeave`](IElement.md#onpointerleave)

***

### onPointerMove()

#### Call Signature

> **onPointerMove**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` for each move of the pointer.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onPointerMove`](IElement.md#onpointermove)

#### Call Signature

> **onPointerMove**\<`S`\>(`selector`, `handler`): [`IEventListener`](IEventListener.md)

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onPointerMove`](IElement.md#onpointermove)

***

### onPointerUp()

#### Call Signature

> **onPointerUp**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` for each button that goes up.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onPointerUp`](IElement.md#onpointerup)

#### Call Signature

> **onPointerUp**\<`S`\>(`selector`, `handler`): [`IEventListener`](IEventListener.md)

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onPointerUp`](IElement.md#onpointerup)

***

### onUnfocused()

#### Call Signature

> **onUnfocused**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` when this element loses the focus.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onUnfocused`](IElement.md#onunfocused)

#### Call Signature

> **onUnfocused**\<`S`\>(`selector`, `handler`): [`IEventListener`](IEventListener.md)

Calls `handler` when the element loses the focus.

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onUnfocused`](IElement.md#onunfocused)

***

### onValueChanged()

#### Call Signature

> **onValueChanged**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` once a change is done: for a text field, on Enter or when it loses the focus.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onValueChanged`](IElement.md#onvaluechanged)

#### Call Signature

> **onValueChanged**\<`S`\>(`selector`, `handler`): [`IEventListener`](IEventListener.md)

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onValueChanged`](IElement.md#onvaluechanged)

***

### onValueChanging()

#### Call Signature

> **onValueChanging**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` for each change, e.g. each character.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onValueChanging`](IElement.md#onvaluechanging)

#### Call Signature

> **onValueChanging**\<`S`\>(`selector`, `handler`): [`IEventListener`](IEventListener.md)

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Inherited from

[`IElement`](IElement.md).[`onValueChanging`](IElement.md#onvaluechanging)

***

### prepareSwap()

> **prepareSwap**(`prepare`): `Promise`\<[`IPreparedSwap`](IPreparedSwap.md)\<`IInputElement`\<`TType`\>\>\>

Prepares a new version of this element, to show it later in one go with `swap()`. `prepare` gets
a copy of this element with nothing inside, which isn't on the page: it fills it, and can be
async. The browser then draws it without showing it, so that `swap()` is fast.

What has the same id and kind in both versions keeps its focus, its scroll position and what
the user typed, checked or chose. Listeners stay on the old elements.

#### Parameters

##### prepare

(`next`) => `void` \| `Promise`\<`void`\>

#### Returns

`Promise`\<[`IPreparedSwap`](IPreparedSwap.md)\<`IInputElement`\<`TType`\>\>\>

#### Throws

If this element isn't on the page. As for any other error, the promise rejects.

#### Throws

If it is the body.

#### Inherited from

[`IElement`](IElement.md).[`prepareSwap`](IElement.md#prepareswap)

***

### remove()

> **remove**(): `void`

Takes the element off the page. It can be added again.

#### Returns

`void`

#### Throws

If it is the body.

#### Inherited from

[`IElement`](IElement.md).[`remove`](IElement.md#remove)

***

### unfocus()

> **unfocus**(): `void`

Takes the focus away from it.

#### Returns

`void`

#### Inherited from

[`IElement`](IElement.md).[`unfocus`](IElement.md#unfocus)
