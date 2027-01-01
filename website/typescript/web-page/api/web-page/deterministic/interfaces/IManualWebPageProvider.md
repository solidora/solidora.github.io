[@solidora/web-page](../../index.md) / [deterministic](../index.md) / IManualWebPageProvider

# Interface: IManualWebPageProvider

A page in memory, whose actor is the test.

## Extends

- [`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md)\<[`ManualElements`](../type-aliases/ManualElements.md)\>

## Properties

### actor

> `readonly` **actor**: [`IPageActor`](IPageActor.md)

***

### body

> `readonly` **body**: [`ManualElement`](../type-aliases/ManualElement.md)\<`"body"`, [`IPlainElement`](../../index/interfaces/IPlainElement.md)\<`"body"`\>\>

Where to add what has no other parent.

#### Throws

If the browser hasn't read the body yet: load the code as a module.

#### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`body`](../../index/interfaces/IWebPageProvider.md#body)

## Methods

### create()

#### Call Signature

> **create**\<`K`\>(`kind`, `configure?`): [`ManualElements`](../type-aliases/ManualElements.md)\[[`NewElementKey`](../../index/type-aliases/NewElementKey.md)\<`K`\>\]

A new element, which is not on the page until it is added, e.g.
`create("li", { class: "task" }, (task) => task.withText("Buy bread"))`. Both the attributes and
the function are optional.

##### Type Parameters

###### K

`K` *extends* [`NewElementKind`](../../index/type-aliases/NewElementKind.md)

##### Parameters

###### kind

`K`

###### configure?

(`element`) => `void`

##### Returns

[`ManualElements`](../type-aliases/ManualElements.md)\[[`NewElementKey`](../../index/type-aliases/NewElementKey.md)\<`K`\>\]

##### Throws

If any of it is wrong, or `kind` is "body".

##### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`create`](../../index/interfaces/IWebPageProvider.md#create)

#### Call Signature

> **create**\<`K`\>(`kind`, `attributes`, `configure?`): [`ManualElements`](../type-aliases/ManualElements.md)\[[`NewElementKey`](../../index/type-aliases/NewElementKey.md)\<`K`\>\]

##### Type Parameters

###### K

`K` *extends* [`NewElementKind`](../../index/type-aliases/NewElementKind.md)

##### Parameters

###### kind

`K`

###### attributes

[`ElementAttributes`](../../index/type-aliases/ElementAttributes.md)\<`K`\> \| `undefined`

###### configure?

(`element`) => `void`

##### Returns

[`ManualElements`](../type-aliases/ManualElements.md)\[[`NewElementKey`](../../index/type-aliases/NewElementKey.md)\<`K`\>\]

##### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`create`](../../index/interfaces/IWebPageProvider.md#create)

#### Call Signature

> **create**\<`TDeclaration`\>(`declaration`): [`ManualElements`](../type-aliases/ManualElements.md)\[[`NewElementKey`](../../index/type-aliases/NewElementKey.md)\<`TDeclaration`\[`"kind"`\]\>\]

The same, from an object, e.g. `create({ kind: "li", content: ["Buy bread"] })`.

##### Type Parameters

###### TDeclaration

`TDeclaration` *extends* [`ElementDeclaration`](../../index/type-aliases/ElementDeclaration.md)\<[`NewElementKind`](../../index/type-aliases/NewElementKind.md)\>

##### Parameters

###### declaration

`TDeclaration`

##### Returns

[`ManualElements`](../type-aliases/ManualElements.md)\[[`NewElementKey`](../../index/type-aliases/NewElementKey.md)\<`TDeclaration`\[`"kind"`\]\>\]

##### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`create`](../../index/interfaces/IWebPageProvider.md#create)

***

### get()

#### Call Signature

> **get**\<`K`\>(`kind`, `by`): [`ManualElements`](../type-aliases/ManualElements.md)\[`FoundKey`\<`K`\> & keyof WebPageElements \| TypedInput \| "textInput" \| "any"\]

The element with this id, e.g. `get("button", { id: "save" })`. It takes any id, even one that a
selector can't have, such as "a.b" or "1".

##### Type Parameters

###### K

`K` *extends* keyof WebPageElements \| [`TypedInput`](../../index/type-aliases/TypedInput.md)\<`"number"` \| `"search"` \| `"time"` \| `"button"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"`\>

##### Parameters

###### kind

`K`

###### by

[`IElementId`](../../index/interfaces/IElementId.md)

##### Returns

[`ManualElements`](../type-aliases/ManualElements.md)\[`FoundKey`\<`K`\> & keyof WebPageElements \| TypedInput \| "textInput" \| "any"\]

##### Throws

If it is missing, or of another kind or type.

##### Throws

If `kind` is unknown, or the id is not a string or is empty.

##### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`get`](../../index/interfaces/IWebPageProvider.md#get)

#### Call Signature

> **get**\<`S`\>(`selector`): [`ManualElements`](../type-aliases/ManualElements.md)\[`FoundKey`\<`Extract`\<`LastKindsOf`\<`WithoutValues`\<`S`, `"number"` \| `"search"` \| `"time"` \| `"button"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"`\>\>, keyof WebPageElements \| TypedInput\<"number" \| "search" \| "time" \| "button" \| "text" \| "tel" \| "url" \| "email" \| "password" \| "range" \| "date" \| "month" \| "week" \| "datetime-local" \| ... 5 more ... \| "reset"\>\>\> & keyof WebPageElements \| TypedInput \| "textInput" \| "any"\]

The element with this kind and id, e.g. `get("button#save")`, or
`get("input#age[type='number']")` for an input.

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementIdSelector`](../../index/type-aliases/ElementIdSelector.md)\<`S`\>

##### Returns

[`ManualElements`](../type-aliases/ManualElements.md)\[`FoundKey`\<`Extract`\<`LastKindsOf`\<`WithoutValues`\<`S`, `"number"` \| `"search"` \| `"time"` \| `"button"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"`\>\>, keyof WebPageElements \| TypedInput\<"number" \| "search" \| "time" \| "button" \| "text" \| "tel" \| "url" \| "email" \| "password" \| "range" \| "date" \| "month" \| "week" \| "datetime-local" \| ... 5 more ... \| "reset"\>\>\> & keyof WebPageElements \| TypedInput \| "textInput" \| "any"\]

##### Throws

If it is missing, or of another kind or type.

##### Throws

If `selector` is not one that `ElementIdSelector` accepts.

##### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`get`](../../index/interfaces/IWebPageProvider.md#get)

***

### getAll()

#### Call Signature

> **getAll**\<`K`\>(`kind`, `filter?`): readonly [`ManualElements`](../type-aliases/ManualElements.md)\[`K`\][]

Every element of this kind, in page order, or an empty list. The list doesn't change
afterwards. `filter` keeps only those that have some classes and attributes.

##### Type Parameters

###### K

`K` *extends* keyof [`WebPageElements`](../../index/interfaces/WebPageElements.md)

##### Parameters

###### kind

`K`

###### filter?

[`IElementFilter`](../../index/interfaces/IElementFilter.md)

##### Returns

readonly [`ManualElements`](../type-aliases/ManualElements.md)\[`K`\][]

##### Throws

If `kind` is unknown, or `filter` has a wrong class or attribute.

##### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`getAll`](../../index/interfaces/IWebPageProvider.md#getall)

#### Call Signature

> **getAll**\<`S`\>(`selector`): readonly [`ManualElements`](../type-aliases/ManualElements.md)\[`Extract`\<`LastKindsOf`\<`WithoutValues`\<`S`, `"number"` \| `"search"` \| `"time"` \| `"button"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"`\>\>, keyof WebPageElements \| [`TypedInput`](../../index/type-aliases/TypedInput.md)\<`"number"` \| `"search"` \| `"time"` \| `"button"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"`\>\>\][]

Every element that a CSS selector finds, in page order, or an empty list, e.g.
`getAll("ul#tasks > li.done")` or `getAll("input[required], textarea")`.

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../../index/type-aliases/ElementSelector.md)\<`S`\>

##### Returns

readonly [`ManualElements`](../type-aliases/ManualElements.md)\[`Extract`\<`LastKindsOf`\<`WithoutValues`\<`S`, `"number"` \| `"search"` \| `"time"` \| `"button"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"`\>\>, keyof WebPageElements \| [`TypedInput`](../../index/type-aliases/TypedInput.md)\<`"number"` \| `"search"` \| `"time"` \| `"button"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"`\>\>\][]

##### Throws

If `selector` is not one that `ElementSelector` accepts.

##### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`getAll`](../../index/interfaces/IWebPageProvider.md#getall)

***

### onClick()

#### Call Signature

> **onClick**(`handler`): [`IEventListener`](../../index/interfaces/IEventListener.md)

Calls `handler` for each click of the primary button. Disabled controls have none.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](../../index/interfaces/IEventListener.md)

##### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`onClick`](../../index/interfaces/IWebPageProvider.md#onclick)

#### Call Signature

> **onClick**\<`S`\>(`selector`, `handler`): [`IEventListener`](../../index/interfaces/IEventListener.md)

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../../index/type-aliases/ElementSelector.md)\<`S`\>

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](../../index/interfaces/IEventListener.md)

##### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`onClick`](../../index/interfaces/IWebPageProvider.md#onclick)

***

### onFocused()

> **onFocused**\<`S`\>(`selector`, `handler`): [`IEventListener`](../../index/interfaces/IEventListener.md)

Calls `handler` when the element gets the focus.

#### Type Parameters

##### S

`S` *extends* `string`

#### Parameters

##### selector

[`ElementSelector`](../../index/type-aliases/ElementSelector.md)\<`S`\>

##### handler

(`event`) => `void`

#### Returns

[`IEventListener`](../../index/interfaces/IEventListener.md)

#### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`onFocused`](../../index/interfaces/IWebPageProvider.md#onfocused)

***

### onKeyDown()

#### Call Signature

> **onKeyDown**(`shortcut`, `handler`): [`IEventListener`](../../index/interfaces/IEventListener.md)

Calls `handler` when exactly the keys of `shortcut` are down, e.g. `"ControlOrMeta+S"`. While a
key is held down, it is called again. It isn't while an input method composes a character.

##### Parameters

###### shortcut

[`ShortcutKey`](../../index/type-aliases/ShortcutKey.md) \| `"Control+A"` \| `"Control+B"` \| `"Control+C"` \| `"Control+D"` \| `"Control+E"` \| `"Control+F"` \| `"Control+G"` \| `"Control+H"` \| `"Control+I"` \| `"Control+J"` \| `"Control+K"` \| `"Control+L"` \| `"Control+M"` \| `"Control+N"` \| `"Control+O"` \| `"Control+P"` \| `"Control+Q"` \| `"Control+R"` \| `"Control+S"` \| `"Control+T"` \| `"Control+U"` \| `"Control+V"` \| `"Control+W"` \| `"Control+X"` \| `"Control+Y"` \| `"Control+Z"` \| `"Control+0"` \| `"Control+1"` \| `"Control+2"` \| `"Control+3"` \| `"Control+4"` \| `"Control+5"` \| `"Control+6"` \| `"Control+7"` \| `"Control+8"` \| `"Control+9"` \| `"Control+F1"` \| `"Control+F2"` \| `"Control+F3"` \| `"Control+F4"` \| `"Control+F5"` \| `"Control+F6"` \| `"Control+F7"` \| `"Control+F8"` \| `"Control+F9"` \| `"Control+F10"` \| `"Control+F11"` \| `"Control+F12"` \| `"Control+Enter"` \| `"Control+Escape"` \| `"Control+Tab"` \| `"Control+Space"` \| `"Control+Backspace"` \| `"Control+Delete"` \| `"Control+Insert"` \| `"Control+Home"` \| `"Control+End"` \| `"Control+PageUp"` \| `"Control+PageDown"` \| `"Control+ArrowUp"` \| `"Control+ArrowDown"` \| `"Control+ArrowLeft"` \| `"Control+ArrowRight"` \| `"Meta+A"` \| `"Meta+B"` \| `"Meta+C"` \| `"Meta+D"` \| `"Meta+E"` \| `"Meta+F"` \| `"Meta+G"` \| `"Meta+H"` \| `"Meta+I"` \| `"Meta+J"` \| `"Meta+K"` \| `"Meta+L"` \| `"Meta+M"` \| `"Meta+N"` \| `"Meta+O"` \| `"Meta+P"` \| `"Meta+Q"` \| `"Meta+R"` \| `"Meta+S"` \| `"Meta+T"` \| `"Meta+U"` \| `"Meta+V"` \| `"Meta+W"` \| `"Meta+X"` \| `"Meta+Y"` \| `"Meta+Z"` \| `"Meta+0"` \| `"Meta+1"` \| `"Meta+2"` \| `"Meta+3"` \| `"Meta+4"` \| `"Meta+5"` \| `"Meta+6"` \| `"Meta+7"` \| `"Meta+8"` \| `"Meta+9"` \| `"Meta+F1"` \| `"Meta+F2"` \| `"Meta+F3"` \| `"Meta+F4"` \| `"Meta+F5"` \| `"Meta+F6"` \| `"Meta+F7"` \| `"Meta+F8"` \| `"Meta+F9"` \| `"Meta+F10"` \| `"Meta+F11"` \| `"Meta+F12"` \| `"Meta+Enter"` \| `"Meta+Escape"` \| `"Meta+Tab"` \| `"Meta+Space"` \| `"Meta+Backspace"` \| `"Meta+Delete"` \| `"Meta+Insert"` \| `"Meta+Home"` \| `"Meta+End"` \| `"Meta+PageUp"` \| `"Meta+PageDown"` \| `"Meta+ArrowUp"` \| `"Meta+ArrowDown"` \| `"Meta+ArrowLeft"` \| `"Meta+ArrowRight"` \| `"ControlOrMeta+A"` \| `"ControlOrMeta+B"` \| `"ControlOrMeta+C"` \| `"ControlOrMeta+D"` \| `"ControlOrMeta+E"` \| `"ControlOrMeta+F"` \| `"ControlOrMeta+G"` \| `"ControlOrMeta+H"` \| `"ControlOrMeta+I"` \| `"ControlOrMeta+J"` \| `"ControlOrMeta+K"` \| `"ControlOrMeta+L"` \| `"ControlOrMeta+M"` \| `"ControlOrMeta+N"` \| `"ControlOrMeta+O"` \| `"ControlOrMeta+P"` \| `"ControlOrMeta+Q"` \| `"ControlOrMeta+R"` \| `"ControlOrMeta+S"` \| `"ControlOrMeta+T"` \| `"ControlOrMeta+U"` \| `"ControlOrMeta+V"` \| `"ControlOrMeta+W"` \| `"ControlOrMeta+X"` \| `"ControlOrMeta+Y"` \| `"ControlOrMeta+Z"` \| `"ControlOrMeta+0"` \| `"ControlOrMeta+1"` \| `"ControlOrMeta+2"` \| `"ControlOrMeta+3"` \| `"ControlOrMeta+4"` \| `"ControlOrMeta+5"` \| `"ControlOrMeta+6"` \| `"ControlOrMeta+7"` \| `"ControlOrMeta+8"` \| `"ControlOrMeta+9"` \| `"ControlOrMeta+F1"` \| `"ControlOrMeta+F2"` \| `"ControlOrMeta+F3"` \| `"ControlOrMeta+F4"` \| `"ControlOrMeta+F5"` \| `"ControlOrMeta+F6"` \| `"ControlOrMeta+F7"` \| `"ControlOrMeta+F8"` \| `"ControlOrMeta+F9"` \| `"ControlOrMeta+F10"` \| `"ControlOrMeta+F11"` \| `"ControlOrMeta+F12"` \| `"ControlOrMeta+Enter"` \| `"ControlOrMeta+Escape"` \| `"ControlOrMeta+Tab"` \| `"ControlOrMeta+Space"` \| `"ControlOrMeta+Backspace"` \| `"ControlOrMeta+Delete"` \| `"ControlOrMeta+Insert"` \| `"ControlOrMeta+Home"` \| `"ControlOrMeta+End"` \| `"ControlOrMeta+PageUp"` \| `"ControlOrMeta+PageDown"` \| `"ControlOrMeta+ArrowUp"` \| `"ControlOrMeta+ArrowDown"` \| `"ControlOrMeta+ArrowLeft"` \| `"ControlOrMeta+ArrowRight"` \| `"Alt+A"` \| `"Alt+B"` \| `"Alt+C"` \| `"Alt+D"` \| `"Alt+E"` \| `"Alt+F"` \| `"Alt+G"` \| `"Alt+H"` \| `"Alt+I"` \| `"Alt+J"` \| `"Alt+K"` \| `"Alt+L"` \| `"Alt+M"` \| `"Alt+N"` \| `"Alt+O"` \| `"Alt+P"` \| `"Alt+Q"` \| `"Alt+R"` \| `"Alt+S"` \| `"Alt+T"` \| `"Alt+U"` \| `"Alt+V"` \| `"Alt+W"` \| `"Alt+X"` \| `"Alt+Y"` \| `"Alt+Z"` \| `"Alt+0"` \| `"Alt+1"` \| `"Alt+2"` \| `"Alt+3"` \| `"Alt+4"` \| `"Alt+5"` \| `"Alt+6"` \| `"Alt+7"` \| `"Alt+8"` \| `"Alt+9"` \| `"Alt+F1"` \| `"Alt+F2"` \| `"Alt+F3"` \| `"Alt+F4"` \| `"Alt+F5"` \| `"Alt+F6"` \| `"Alt+F7"` \| `"Alt+F8"` \| `"Alt+F9"` \| `"Alt+F10"` \| `"Alt+F11"` \| `"Alt+F12"` \| `"Alt+Enter"` \| `"Alt+Escape"` \| `"Alt+Tab"` \| `"Alt+Space"` \| `"Alt+Backspace"` \| `"Alt+Delete"` \| `"Alt+Insert"` \| `"Alt+Home"` \| `"Alt+End"` \| `"Alt+PageUp"` \| `"Alt+PageDown"` \| `"Alt+ArrowUp"` \| `"Alt+ArrowDown"` \| `"Alt+ArrowLeft"` \| `"Alt+ArrowRight"` \| `"Shift+A"` \| `"Shift+B"` \| `"Shift+C"` \| `"Shift+D"` \| `"Shift+E"` \| `"Shift+F"` \| `"Shift+G"` \| `"Shift+H"` \| `"Shift+I"` \| `"Shift+J"` \| `"Shift+K"` \| `"Shift+L"` \| `"Shift+M"` \| `"Shift+N"` \| `"Shift+O"` \| `"Shift+P"` \| `"Shift+Q"` \| `"Shift+R"` \| `"Shift+S"` \| `"Shift+T"` \| `"Shift+U"` \| `"Shift+V"` \| `"Shift+W"` \| `"Shift+X"` \| `"Shift+Y"` \| `"Shift+Z"` \| `"Shift+0"` \| `"Shift+1"` \| `"Shift+2"` \| `"Shift+3"` \| `"Shift+4"` \| `"Shift+5"` \| `"Shift+6"` \| `"Shift+7"` \| `"Shift+8"` \| `"Shift+9"` \| `"Shift+F1"` \| `"Shift+F2"` \| `"Shift+F3"` \| `"Shift+F4"` \| `"Shift+F5"` \| `"Shift+F6"` \| `"Shift+F7"` \| `"Shift+F8"` \| `"Shift+F9"` \| `"Shift+F10"` \| `"Shift+F11"` \| `"Shift+F12"` \| `"Shift+Enter"` \| `"Shift+Escape"` \| `"Shift+Tab"` \| `"Shift+Space"` \| `"Shift+Backspace"` \| `"Shift+Delete"` \| `"Shift+Insert"` \| `"Shift+Home"` \| `"Shift+End"` \| `"Shift+PageUp"` \| `"Shift+PageDown"` \| `"Shift+ArrowUp"` \| `"Shift+ArrowDown"` \| `"Shift+ArrowLeft"` \| `"Shift+ArrowRight"` \| `"Alt+Shift+A"` \| `"Alt+Shift+B"` \| `"Alt+Shift+C"` \| `"Alt+Shift+D"` \| `"Alt+Shift+E"` \| `"Alt+Shift+F"` \| `"Alt+Shift+G"` \| `"Alt+Shift+H"` \| `"Alt+Shift+I"` \| `"Alt+Shift+J"` \| `"Alt+Shift+K"` \| `"Alt+Shift+L"` \| `"Alt+Shift+M"` \| `"Alt+Shift+N"` \| `"Alt+Shift+O"` \| `"Alt+Shift+P"` \| `"Alt+Shift+Q"` \| `"Alt+Shift+R"` \| `"Alt+Shift+S"` \| `"Alt+Shift+T"` \| `"Alt+Shift+U"` \| `"Alt+Shift+V"` \| `"Alt+Shift+W"` \| `"Alt+Shift+X"` \| `"Alt+Shift+Y"` \| `"Alt+Shift+Z"` \| `"Alt+Shift+0"` \| `"Alt+Shift+1"` \| `"Alt+Shift+2"` \| `"Alt+Shift+3"` \| `"Alt+Shift+4"` \| `"Alt+Shift+5"` \| `"Alt+Shift+6"` \| `"Alt+Shift+7"` \| `"Alt+Shift+8"` \| `"Alt+Shift+9"` \| `"Alt+Shift+F1"` \| `"Alt+Shift+F2"` \| `"Alt+Shift+F3"` \| `"Alt+Shift+F4"` \| `"Alt+Shift+F5"` \| `"Alt+Shift+F6"` \| `"Alt+Shift+F7"` \| `"Alt+Shift+F8"` \| `"Alt+Shift+F9"` \| `"Alt+Shift+F10"` \| `"Alt+Shift+F11"` \| `"Alt+Shift+F12"` \| `"Alt+Shift+Enter"` \| `"Alt+Shift+Escape"` \| `"Alt+Shift+Tab"` \| `"Alt+Shift+Space"` \| `"Alt+Shift+Backspace"` \| `"Alt+Shift+Delete"` \| `"Alt+Shift+Insert"` \| `"Alt+Shift+Home"` \| `"Alt+Shift+End"` \| `"Alt+Shift+PageUp"` \| `"Alt+Shift+PageDown"` \| `"Alt+Shift+ArrowUp"` \| `"Alt+Shift+ArrowDown"` \| `"Alt+Shift+ArrowLeft"` \| `"Alt+Shift+ArrowRight"` \| `"Control+Shift+A"` \| `"Control+Shift+B"` \| `"Control+Shift+C"` \| `"Control+Shift+D"` \| `"Control+Shift+E"` \| `"Control+Shift+F"` \| `"Control+Shift+G"` \| `"Control+Shift+H"` \| `"Control+Shift+I"` \| `"Control+Shift+J"` \| `"Control+Shift+K"` \| `"Control+Shift+L"` \| `"Control+Shift+M"` \| `"Control+Shift+N"` \| `"Control+Shift+O"` \| `"Control+Shift+P"` \| `"Control+Shift+Q"` \| `"Control+Shift+R"` \| `"Control+Shift+S"` \| `"Control+Shift+T"` \| `"Control+Shift+U"` \| `"Control+Shift+V"` \| `"Control+Shift+W"` \| `"Control+Shift+X"` \| `"Control+Shift+Y"` \| `"Control+Shift+Z"` \| `"Control+Shift+0"` \| `"Control+Shift+1"` \| `"Control+Shift+2"` \| `"Control+Shift+3"` \| `"Control+Shift+4"` \| `"Control+Shift+5"` \| `"Control+Shift+6"` \| `"Control+Shift+7"` \| `"Control+Shift+8"` \| `"Control+Shift+9"` \| `"Control+Shift+F1"` \| `"Control+Shift+F2"` \| `"Control+Shift+F3"` \| `"Control+Shift+F4"` \| `"Control+Shift+F5"` \| `"Control+Shift+F6"` \| `"Control+Shift+F7"` \| `"Control+Shift+F8"` \| `"Control+Shift+F9"` \| `"Control+Shift+F10"` \| `"Control+Shift+F11"` \| `"Control+Shift+F12"` \| `"Control+Shift+Enter"` \| `"Control+Shift+Escape"` \| `"Control+Shift+Tab"` \| `"Control+Shift+Space"` \| `"Control+Shift+Backspace"` \| `"Control+Shift+Delete"` \| `"Control+Shift+Insert"` \| `"Control+Shift+Home"` \| `"Control+Shift+End"` \| `"Control+Shift+PageUp"` \| `"Control+Shift+PageDown"` \| `"Control+Shift+ArrowUp"` \| `"Control+Shift+ArrowDown"` \| `"Control+Shift+ArrowLeft"` \| `"Control+Shift+ArrowRight"` \| `"Control+Alt+A"` \| `"Control+Alt+B"` \| `"Control+Alt+C"` \| `"Control+Alt+D"` \| `"Control+Alt+E"` \| `"Control+Alt+F"` \| `"Control+Alt+G"` \| `"Control+Alt+H"` \| `"Control+Alt+I"` \| `"Control+Alt+J"` \| `"Control+Alt+K"` \| `"Control+Alt+L"` \| `"Control+Alt+M"` \| `"Control+Alt+N"` \| `"Control+Alt+O"` \| `"Control+Alt+P"` \| `"Control+Alt+Q"` \| `"Control+Alt+R"` \| `"Control+Alt+S"` \| `"Control+Alt+T"` \| `"Control+Alt+U"` \| `"Control+Alt+V"` \| `"Control+Alt+W"` \| `"Control+Alt+X"` \| `"Control+Alt+Y"` \| `"Control+Alt+Z"` \| `"Control+Alt+0"` \| `"Control+Alt+1"` \| `"Control+Alt+2"` \| `"Control+Alt+3"` \| `"Control+Alt+4"` \| `"Control+Alt+5"` \| `"Control+Alt+6"` \| `"Control+Alt+7"` \| `"Control+Alt+8"` \| `"Control+Alt+9"` \| `"Control+Alt+F1"` \| `"Control+Alt+F2"` \| `"Control+Alt+F3"` \| `"Control+Alt+F4"` \| `"Control+Alt+F5"` \| `"Control+Alt+F6"` \| `"Control+Alt+F7"` \| `"Control+Alt+F8"` \| `"Control+Alt+F9"` \| `"Control+Alt+F10"` \| `"Control+Alt+F11"` \| `"Control+Alt+F12"` \| `"Control+Alt+Enter"` \| `"Control+Alt+Escape"` \| `"Control+Alt+Tab"` \| `"Control+Alt+Space"` \| `"Control+Alt+Backspace"` \| `"Control+Alt+Delete"` \| `"Control+Alt+Insert"` \| `"Control+Alt+Home"` \| `"Control+Alt+End"` \| `"Control+Alt+PageUp"` \| `"Control+Alt+PageDown"` \| `"Control+Alt+ArrowUp"` \| `"Control+Alt+ArrowDown"` \| `"Control+Alt+ArrowLeft"` \| `"Control+Alt+ArrowRight"` \| `"Control+Alt+Shift+A"` \| `"Control+Alt+Shift+B"` \| `"Control+Alt+Shift+C"` \| `"Control+Alt+Shift+D"` \| `"Control+Alt+Shift+E"` \| `"Control+Alt+Shift+F"` \| `"Control+Alt+Shift+G"` \| `"Control+Alt+Shift+H"` \| `"Control+Alt+Shift+I"` \| `"Control+Alt+Shift+J"` \| `"Control+Alt+Shift+K"` \| `"Control+Alt+Shift+L"` \| `"Control+Alt+Shift+M"` \| `"Control+Alt+Shift+N"` \| `"Control+Alt+Shift+O"` \| `"Control+Alt+Shift+P"` \| `"Control+Alt+Shift+Q"` \| `"Control+Alt+Shift+R"` \| `"Control+Alt+Shift+S"` \| `"Control+Alt+Shift+T"` \| `"Control+Alt+Shift+U"` \| `"Control+Alt+Shift+V"` \| `"Control+Alt+Shift+W"` \| `"Control+Alt+Shift+X"` \| `"Control+Alt+Shift+Y"` \| `"Control+Alt+Shift+Z"` \| `"Control+Alt+Shift+0"` \| `"Control+Alt+Shift+1"` \| `"Control+Alt+Shift+2"` \| `"Control+Alt+Shift+3"` \| `"Control+Alt+Shift+4"` \| `"Control+Alt+Shift+5"` \| `"Control+Alt+Shift+6"` \| `"Control+Alt+Shift+7"` \| `"Control+Alt+Shift+8"` \| `"Control+Alt+Shift+9"` \| `"Control+Alt+Shift+F1"` \| `"Control+Alt+Shift+F2"` \| `"Control+Alt+Shift+F3"` \| `"Control+Alt+Shift+F4"` \| `"Control+Alt+Shift+F5"` \| `"Control+Alt+Shift+F6"` \| `"Control+Alt+Shift+F7"` \| `"Control+Alt+Shift+F8"` \| `"Control+Alt+Shift+F9"` \| `"Control+Alt+Shift+F10"` \| `"Control+Alt+Shift+F11"` \| `"Control+Alt+Shift+F12"` \| `"Control+Alt+Shift+Enter"` \| `"Control+Alt+Shift+Escape"` \| `"Control+Alt+Shift+Tab"` \| `"Control+Alt+Shift+Space"` \| `"Control+Alt+Shift+Backspace"` \| `"Control+Alt+Shift+Delete"` \| `"Control+Alt+Shift+Insert"` \| `"Control+Alt+Shift+Home"` \| `"Control+Alt+Shift+End"` \| `"Control+Alt+Shift+PageUp"` \| `"Control+Alt+Shift+PageDown"` \| `"Control+Alt+Shift+ArrowUp"` \| `"Control+Alt+Shift+ArrowDown"` \| `"Control+Alt+Shift+ArrowLeft"` \| `"Control+Alt+Shift+ArrowRight"` \| `"Meta+Shift+A"` \| `"Meta+Shift+B"` \| `"Meta+Shift+C"` \| `"Meta+Shift+D"` \| `"Meta+Shift+E"` \| `"Meta+Shift+F"` \| `"Meta+Shift+G"` \| `"Meta+Shift+H"` \| `"Meta+Shift+I"` \| `"Meta+Shift+J"` \| `"Meta+Shift+K"` \| `"Meta+Shift+L"` \| `"Meta+Shift+M"` \| `"Meta+Shift+N"` \| `"Meta+Shift+O"` \| `"Meta+Shift+P"` \| `"Meta+Shift+Q"` \| `"Meta+Shift+R"` \| `"Meta+Shift+S"` \| `"Meta+Shift+T"` \| `"Meta+Shift+U"` \| `"Meta+Shift+V"` \| `"Meta+Shift+W"` \| `"Meta+Shift+X"` \| `"Meta+Shift+Y"` \| `"Meta+Shift+Z"` \| `"Meta+Shift+0"` \| `"Meta+Shift+1"` \| `"Meta+Shift+2"` \| `"Meta+Shift+3"` \| `"Meta+Shift+4"` \| `"Meta+Shift+5"` \| `"Meta+Shift+6"` \| `"Meta+Shift+7"` \| `"Meta+Shift+8"` \| `"Meta+Shift+9"` \| `"Meta+Shift+F1"` \| `"Meta+Shift+F2"` \| `"Meta+Shift+F3"` \| `"Meta+Shift+F4"` \| `"Meta+Shift+F5"` \| `"Meta+Shift+F6"` \| `"Meta+Shift+F7"` \| `"Meta+Shift+F8"` \| `"Meta+Shift+F9"` \| `"Meta+Shift+F10"` \| `"Meta+Shift+F11"` \| `"Meta+Shift+F12"` \| `"Meta+Shift+Enter"` \| `"Meta+Shift+Escape"` \| `"Meta+Shift+Tab"` \| `"Meta+Shift+Space"` \| `"Meta+Shift+Backspace"` \| `"Meta+Shift+Delete"` \| `"Meta+Shift+Insert"` \| `"Meta+Shift+Home"` \| `"Meta+Shift+End"` \| `"Meta+Shift+PageUp"` \| `"Meta+Shift+PageDown"` \| `"Meta+Shift+ArrowUp"` \| `"Meta+Shift+ArrowDown"` \| `"Meta+Shift+ArrowLeft"` \| `"Meta+Shift+ArrowRight"` \| `"Meta+Alt+A"` \| `"Meta+Alt+B"` \| `"Meta+Alt+C"` \| `"Meta+Alt+D"` \| `"Meta+Alt+E"` \| `"Meta+Alt+F"` \| `"Meta+Alt+G"` \| `"Meta+Alt+H"` \| `"Meta+Alt+I"` \| `"Meta+Alt+J"` \| `"Meta+Alt+K"` \| `"Meta+Alt+L"` \| `"Meta+Alt+M"` \| `"Meta+Alt+N"` \| `"Meta+Alt+O"` \| `"Meta+Alt+P"` \| `"Meta+Alt+Q"` \| `"Meta+Alt+R"` \| `"Meta+Alt+S"` \| `"Meta+Alt+T"` \| `"Meta+Alt+U"` \| `"Meta+Alt+V"` \| `"Meta+Alt+W"` \| `"Meta+Alt+X"` \| `"Meta+Alt+Y"` \| `"Meta+Alt+Z"` \| `"Meta+Alt+0"` \| `"Meta+Alt+1"` \| `"Meta+Alt+2"` \| `"Meta+Alt+3"` \| `"Meta+Alt+4"` \| `"Meta+Alt+5"` \| `"Meta+Alt+6"` \| `"Meta+Alt+7"` \| `"Meta+Alt+8"` \| `"Meta+Alt+9"` \| `"Meta+Alt+F1"` \| `"Meta+Alt+F2"` \| `"Meta+Alt+F3"` \| `"Meta+Alt+F4"` \| `"Meta+Alt+F5"` \| `"Meta+Alt+F6"` \| `"Meta+Alt+F7"` \| `"Meta+Alt+F8"` \| `"Meta+Alt+F9"` \| `"Meta+Alt+F10"` \| `"Meta+Alt+F11"` \| `"Meta+Alt+F12"` \| `"Meta+Alt+Enter"` \| `"Meta+Alt+Escape"` \| `"Meta+Alt+Tab"` \| `"Meta+Alt+Space"` \| `"Meta+Alt+Backspace"` \| `"Meta+Alt+Delete"` \| `"Meta+Alt+Insert"` \| `"Meta+Alt+Home"` \| `"Meta+Alt+End"` \| `"Meta+Alt+PageUp"` \| `"Meta+Alt+PageDown"` \| `"Meta+Alt+ArrowUp"` \| `"Meta+Alt+ArrowDown"` \| `"Meta+Alt+ArrowLeft"` \| `"Meta+Alt+ArrowRight"` \| `"Meta+Alt+Shift+A"` \| `"Meta+Alt+Shift+B"` \| `"Meta+Alt+Shift+C"` \| `"Meta+Alt+Shift+D"` \| `"Meta+Alt+Shift+E"` \| `"Meta+Alt+Shift+F"` \| `"Meta+Alt+Shift+G"` \| `"Meta+Alt+Shift+H"` \| `"Meta+Alt+Shift+I"` \| `"Meta+Alt+Shift+J"` \| `"Meta+Alt+Shift+K"` \| `"Meta+Alt+Shift+L"` \| `"Meta+Alt+Shift+M"` \| `"Meta+Alt+Shift+N"` \| `"Meta+Alt+Shift+O"` \| `"Meta+Alt+Shift+P"` \| `"Meta+Alt+Shift+Q"` \| `"Meta+Alt+Shift+R"` \| `"Meta+Alt+Shift+S"` \| `"Meta+Alt+Shift+T"` \| `"Meta+Alt+Shift+U"` \| `"Meta+Alt+Shift+V"` \| `"Meta+Alt+Shift+W"` \| `"Meta+Alt+Shift+X"` \| `"Meta+Alt+Shift+Y"` \| `"Meta+Alt+Shift+Z"` \| `"Meta+Alt+Shift+0"` \| `"Meta+Alt+Shift+1"` \| `"Meta+Alt+Shift+2"` \| `"Meta+Alt+Shift+3"` \| `"Meta+Alt+Shift+4"` \| `"Meta+Alt+Shift+5"` \| `"Meta+Alt+Shift+6"` \| `"Meta+Alt+Shift+7"` \| `"Meta+Alt+Shift+8"` \| `"Meta+Alt+Shift+9"` \| `"Meta+Alt+Shift+F1"` \| `"Meta+Alt+Shift+F2"` \| `"Meta+Alt+Shift+F3"` \| `"Meta+Alt+Shift+F4"` \| `"Meta+Alt+Shift+F5"` \| `"Meta+Alt+Shift+F6"` \| `"Meta+Alt+Shift+F7"` \| `"Meta+Alt+Shift+F8"` \| `"Meta+Alt+Shift+F9"` \| `"Meta+Alt+Shift+F10"` \| `"Meta+Alt+Shift+F11"` \| `"Meta+Alt+Shift+F12"` \| `"Meta+Alt+Shift+Enter"` \| `"Meta+Alt+Shift+Escape"` \| `"Meta+Alt+Shift+Tab"` \| `"Meta+Alt+Shift+Space"` \| `"Meta+Alt+Shift+Backspace"` \| `"Meta+Alt+Shift+Delete"` \| `"Meta+Alt+Shift+Insert"` \| `"Meta+Alt+Shift+Home"` \| `"Meta+Alt+Shift+End"` \| `"Meta+Alt+Shift+PageUp"` \| `"Meta+Alt+Shift+PageDown"` \| `"Meta+Alt+Shift+ArrowUp"` \| `"Meta+Alt+Shift+ArrowDown"` \| `"Meta+Alt+Shift+ArrowLeft"` \| `"Meta+Alt+Shift+ArrowRight"` \| `"ControlOrMeta+Shift+A"` \| `"ControlOrMeta+Shift+B"` \| `"ControlOrMeta+Shift+C"` \| `"ControlOrMeta+Shift+D"` \| `"ControlOrMeta+Shift+E"` \| `"ControlOrMeta+Shift+F"` \| `"ControlOrMeta+Shift+G"` \| `"ControlOrMeta+Shift+H"` \| `"ControlOrMeta+Shift+I"` \| `"ControlOrMeta+Shift+J"` \| `"ControlOrMeta+Shift+K"` \| `"ControlOrMeta+Shift+L"` \| `"ControlOrMeta+Shift+M"` \| `"ControlOrMeta+Shift+N"` \| `"ControlOrMeta+Shift+O"` \| `"ControlOrMeta+Shift+P"` \| `"ControlOrMeta+Shift+Q"` \| `"ControlOrMeta+Shift+R"` \| `"ControlOrMeta+Shift+S"` \| `"ControlOrMeta+Shift+T"` \| `"ControlOrMeta+Shift+U"` \| `"ControlOrMeta+Shift+V"` \| `"ControlOrMeta+Shift+W"` \| `"ControlOrMeta+Shift+X"` \| `"ControlOrMeta+Shift+Y"` \| `"ControlOrMeta+Shift+Z"` \| `"ControlOrMeta+Shift+0"` \| `"ControlOrMeta+Shift+1"` \| `"ControlOrMeta+Shift+2"` \| `"ControlOrMeta+Shift+3"` \| `"ControlOrMeta+Shift+4"` \| `"ControlOrMeta+Shift+5"` \| `"ControlOrMeta+Shift+6"` \| `"ControlOrMeta+Shift+7"` \| `"ControlOrMeta+Shift+8"` \| `"ControlOrMeta+Shift+9"` \| `"ControlOrMeta+Shift+F1"` \| `"ControlOrMeta+Shift+F2"` \| `"ControlOrMeta+Shift+F3"` \| `"ControlOrMeta+Shift+F4"` \| `"ControlOrMeta+Shift+F5"` \| `"ControlOrMeta+Shift+F6"` \| `"ControlOrMeta+Shift+F7"` \| `"ControlOrMeta+Shift+F8"` \| `"ControlOrMeta+Shift+F9"` \| `"ControlOrMeta+Shift+F10"` \| `"ControlOrMeta+Shift+F11"` \| `"ControlOrMeta+Shift+F12"` \| `"ControlOrMeta+Shift+Enter"` \| `"ControlOrMeta+Shift+Escape"` \| `"ControlOrMeta+Shift+Tab"` \| `"ControlOrMeta+Shift+Space"` \| `"ControlOrMeta+Shift+Backspace"` \| `"ControlOrMeta+Shift+Delete"` \| `"ControlOrMeta+Shift+Insert"` \| `"ControlOrMeta+Shift+Home"` \| `"ControlOrMeta+Shift+End"` \| `"ControlOrMeta+Shift+PageUp"` \| `"ControlOrMeta+Shift+PageDown"` \| `"ControlOrMeta+Shift+ArrowUp"` \| `"ControlOrMeta+Shift+ArrowDown"` \| `"ControlOrMeta+Shift+ArrowLeft"` \| `"ControlOrMeta+Shift+ArrowRight"` \| `"ControlOrMeta+Alt+A"` \| `"ControlOrMeta+Alt+B"` \| `"ControlOrMeta+Alt+C"` \| `"ControlOrMeta+Alt+D"` \| `"ControlOrMeta+Alt+E"` \| `"ControlOrMeta+Alt+F"` \| `"ControlOrMeta+Alt+G"` \| `"ControlOrMeta+Alt+H"` \| `"ControlOrMeta+Alt+I"` \| `"ControlOrMeta+Alt+J"` \| `"ControlOrMeta+Alt+K"` \| `"ControlOrMeta+Alt+L"` \| `"ControlOrMeta+Alt+M"` \| `"ControlOrMeta+Alt+N"` \| `"ControlOrMeta+Alt+O"` \| `"ControlOrMeta+Alt+P"` \| `"ControlOrMeta+Alt+Q"` \| `"ControlOrMeta+Alt+R"` \| `"ControlOrMeta+Alt+S"` \| `"ControlOrMeta+Alt+T"` \| `"ControlOrMeta+Alt+U"` \| `"ControlOrMeta+Alt+V"` \| `"ControlOrMeta+Alt+W"` \| `"ControlOrMeta+Alt+X"` \| `"ControlOrMeta+Alt+Y"` \| `"ControlOrMeta+Alt+Z"` \| `"ControlOrMeta+Alt+0"` \| `"ControlOrMeta+Alt+1"` \| `"ControlOrMeta+Alt+2"` \| `"ControlOrMeta+Alt+3"` \| `"ControlOrMeta+Alt+4"` \| `"ControlOrMeta+Alt+5"` \| `"ControlOrMeta+Alt+6"` \| `"ControlOrMeta+Alt+7"` \| `"ControlOrMeta+Alt+8"` \| `"ControlOrMeta+Alt+9"` \| `"ControlOrMeta+Alt+F1"` \| `"ControlOrMeta+Alt+F2"` \| `"ControlOrMeta+Alt+F3"` \| `"ControlOrMeta+Alt+F4"` \| `"ControlOrMeta+Alt+F5"` \| `"ControlOrMeta+Alt+F6"` \| `"ControlOrMeta+Alt+F7"` \| `"ControlOrMeta+Alt+F8"` \| `"ControlOrMeta+Alt+F9"` \| `"ControlOrMeta+Alt+F10"` \| `"ControlOrMeta+Alt+F11"` \| `"ControlOrMeta+Alt+F12"` \| `"ControlOrMeta+Alt+Enter"` \| `"ControlOrMeta+Alt+Escape"` \| `"ControlOrMeta+Alt+Tab"` \| `"ControlOrMeta+Alt+Space"` \| `"ControlOrMeta+Alt+Backspace"` \| `"ControlOrMeta+Alt+Delete"` \| `"ControlOrMeta+Alt+Insert"` \| `"ControlOrMeta+Alt+Home"` \| `"ControlOrMeta+Alt+End"` \| `"ControlOrMeta+Alt+PageUp"` \| `"ControlOrMeta+Alt+PageDown"` \| `"ControlOrMeta+Alt+ArrowUp"` \| `"ControlOrMeta+Alt+ArrowDown"` \| `"ControlOrMeta+Alt+ArrowLeft"` \| `"ControlOrMeta+Alt+ArrowRight"` \| `"ControlOrMeta+Alt+Shift+A"` \| `"ControlOrMeta+Alt+Shift+B"` \| `"ControlOrMeta+Alt+Shift+C"` \| `"ControlOrMeta+Alt+Shift+D"` \| `"ControlOrMeta+Alt+Shift+E"` \| `"ControlOrMeta+Alt+Shift+F"` \| `"ControlOrMeta+Alt+Shift+G"` \| `"ControlOrMeta+Alt+Shift+H"` \| `"ControlOrMeta+Alt+Shift+I"` \| `"ControlOrMeta+Alt+Shift+J"` \| `"ControlOrMeta+Alt+Shift+K"` \| `"ControlOrMeta+Alt+Shift+L"` \| `"ControlOrMeta+Alt+Shift+M"` \| `"ControlOrMeta+Alt+Shift+N"` \| `"ControlOrMeta+Alt+Shift+O"` \| `"ControlOrMeta+Alt+Shift+P"` \| `"ControlOrMeta+Alt+Shift+Q"` \| `"ControlOrMeta+Alt+Shift+R"` \| `"ControlOrMeta+Alt+Shift+S"` \| `"ControlOrMeta+Alt+Shift+T"` \| `"ControlOrMeta+Alt+Shift+U"` \| `"ControlOrMeta+Alt+Shift+V"` \| `"ControlOrMeta+Alt+Shift+W"` \| `"ControlOrMeta+Alt+Shift+X"` \| `"ControlOrMeta+Alt+Shift+Y"` \| `"ControlOrMeta+Alt+Shift+Z"` \| `"ControlOrMeta+Alt+Shift+0"` \| `"ControlOrMeta+Alt+Shift+1"` \| `"ControlOrMeta+Alt+Shift+2"` \| `"ControlOrMeta+Alt+Shift+3"` \| `"ControlOrMeta+Alt+Shift+4"` \| `"ControlOrMeta+Alt+Shift+5"` \| `"ControlOrMeta+Alt+Shift+6"` \| `"ControlOrMeta+Alt+Shift+7"` \| `"ControlOrMeta+Alt+Shift+8"` \| `"ControlOrMeta+Alt+Shift+9"` \| `"ControlOrMeta+Alt+Shift+F1"` \| `"ControlOrMeta+Alt+Shift+F2"` \| `"ControlOrMeta+Alt+Shift+F3"` \| `"ControlOrMeta+Alt+Shift+F4"` \| `"ControlOrMeta+Alt+Shift+F5"` \| `"ControlOrMeta+Alt+Shift+F6"` \| `"ControlOrMeta+Alt+Shift+F7"` \| `"ControlOrMeta+Alt+Shift+F8"` \| `"ControlOrMeta+Alt+Shift+F9"` \| `"ControlOrMeta+Alt+Shift+F10"` \| `"ControlOrMeta+Alt+Shift+F11"` \| `"ControlOrMeta+Alt+Shift+F12"` \| `"ControlOrMeta+Alt+Shift+Enter"` \| `"ControlOrMeta+Alt+Shift+Escape"` \| `"ControlOrMeta+Alt+Shift+Tab"` \| `"ControlOrMeta+Alt+Shift+Space"` \| `"ControlOrMeta+Alt+Shift+Backspace"` \| `"ControlOrMeta+Alt+Shift+Delete"` \| `"ControlOrMeta+Alt+Shift+Insert"` \| `"ControlOrMeta+Alt+Shift+Home"` \| `"ControlOrMeta+Alt+Shift+End"` \| `"ControlOrMeta+Alt+Shift+PageUp"` \| `"ControlOrMeta+Alt+Shift+PageDown"` \| `"ControlOrMeta+Alt+Shift+ArrowUp"` \| `"ControlOrMeta+Alt+Shift+ArrowDown"` \| `"ControlOrMeta+Alt+Shift+ArrowLeft"` \| `"ControlOrMeta+Alt+Shift+ArrowRight"`

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](../../index/interfaces/IEventListener.md)

##### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`onKeyDown`](../../index/interfaces/IWebPageProvider.md#onkeydown)

#### Call Signature

> **onKeyDown**\<`S`\>(`selector`, `shortcut`, `handler`): [`IEventListener`](../../index/interfaces/IEventListener.md)

The same, in the elements that `selector` finds, e.g. `onKeyDown("input", "Enter", save)`.

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../../index/type-aliases/ElementSelector.md)\<`S`\>

###### shortcut

[`ShortcutKey`](../../index/type-aliases/ShortcutKey.md) \| `"Control+A"` \| `"Control+B"` \| `"Control+C"` \| `"Control+D"` \| `"Control+E"` \| `"Control+F"` \| `"Control+G"` \| `"Control+H"` \| `"Control+I"` \| `"Control+J"` \| `"Control+K"` \| `"Control+L"` \| `"Control+M"` \| `"Control+N"` \| `"Control+O"` \| `"Control+P"` \| `"Control+Q"` \| `"Control+R"` \| `"Control+S"` \| `"Control+T"` \| `"Control+U"` \| `"Control+V"` \| `"Control+W"` \| `"Control+X"` \| `"Control+Y"` \| `"Control+Z"` \| `"Control+0"` \| `"Control+1"` \| `"Control+2"` \| `"Control+3"` \| `"Control+4"` \| `"Control+5"` \| `"Control+6"` \| `"Control+7"` \| `"Control+8"` \| `"Control+9"` \| `"Control+F1"` \| `"Control+F2"` \| `"Control+F3"` \| `"Control+F4"` \| `"Control+F5"` \| `"Control+F6"` \| `"Control+F7"` \| `"Control+F8"` \| `"Control+F9"` \| `"Control+F10"` \| `"Control+F11"` \| `"Control+F12"` \| `"Control+Enter"` \| `"Control+Escape"` \| `"Control+Tab"` \| `"Control+Space"` \| `"Control+Backspace"` \| `"Control+Delete"` \| `"Control+Insert"` \| `"Control+Home"` \| `"Control+End"` \| `"Control+PageUp"` \| `"Control+PageDown"` \| `"Control+ArrowUp"` \| `"Control+ArrowDown"` \| `"Control+ArrowLeft"` \| `"Control+ArrowRight"` \| `"Meta+A"` \| `"Meta+B"` \| `"Meta+C"` \| `"Meta+D"` \| `"Meta+E"` \| `"Meta+F"` \| `"Meta+G"` \| `"Meta+H"` \| `"Meta+I"` \| `"Meta+J"` \| `"Meta+K"` \| `"Meta+L"` \| `"Meta+M"` \| `"Meta+N"` \| `"Meta+O"` \| `"Meta+P"` \| `"Meta+Q"` \| `"Meta+R"` \| `"Meta+S"` \| `"Meta+T"` \| `"Meta+U"` \| `"Meta+V"` \| `"Meta+W"` \| `"Meta+X"` \| `"Meta+Y"` \| `"Meta+Z"` \| `"Meta+0"` \| `"Meta+1"` \| `"Meta+2"` \| `"Meta+3"` \| `"Meta+4"` \| `"Meta+5"` \| `"Meta+6"` \| `"Meta+7"` \| `"Meta+8"` \| `"Meta+9"` \| `"Meta+F1"` \| `"Meta+F2"` \| `"Meta+F3"` \| `"Meta+F4"` \| `"Meta+F5"` \| `"Meta+F6"` \| `"Meta+F7"` \| `"Meta+F8"` \| `"Meta+F9"` \| `"Meta+F10"` \| `"Meta+F11"` \| `"Meta+F12"` \| `"Meta+Enter"` \| `"Meta+Escape"` \| `"Meta+Tab"` \| `"Meta+Space"` \| `"Meta+Backspace"` \| `"Meta+Delete"` \| `"Meta+Insert"` \| `"Meta+Home"` \| `"Meta+End"` \| `"Meta+PageUp"` \| `"Meta+PageDown"` \| `"Meta+ArrowUp"` \| `"Meta+ArrowDown"` \| `"Meta+ArrowLeft"` \| `"Meta+ArrowRight"` \| `"ControlOrMeta+A"` \| `"ControlOrMeta+B"` \| `"ControlOrMeta+C"` \| `"ControlOrMeta+D"` \| `"ControlOrMeta+E"` \| `"ControlOrMeta+F"` \| `"ControlOrMeta+G"` \| `"ControlOrMeta+H"` \| `"ControlOrMeta+I"` \| `"ControlOrMeta+J"` \| `"ControlOrMeta+K"` \| `"ControlOrMeta+L"` \| `"ControlOrMeta+M"` \| `"ControlOrMeta+N"` \| `"ControlOrMeta+O"` \| `"ControlOrMeta+P"` \| `"ControlOrMeta+Q"` \| `"ControlOrMeta+R"` \| `"ControlOrMeta+S"` \| `"ControlOrMeta+T"` \| `"ControlOrMeta+U"` \| `"ControlOrMeta+V"` \| `"ControlOrMeta+W"` \| `"ControlOrMeta+X"` \| `"ControlOrMeta+Y"` \| `"ControlOrMeta+Z"` \| `"ControlOrMeta+0"` \| `"ControlOrMeta+1"` \| `"ControlOrMeta+2"` \| `"ControlOrMeta+3"` \| `"ControlOrMeta+4"` \| `"ControlOrMeta+5"` \| `"ControlOrMeta+6"` \| `"ControlOrMeta+7"` \| `"ControlOrMeta+8"` \| `"ControlOrMeta+9"` \| `"ControlOrMeta+F1"` \| `"ControlOrMeta+F2"` \| `"ControlOrMeta+F3"` \| `"ControlOrMeta+F4"` \| `"ControlOrMeta+F5"` \| `"ControlOrMeta+F6"` \| `"ControlOrMeta+F7"` \| `"ControlOrMeta+F8"` \| `"ControlOrMeta+F9"` \| `"ControlOrMeta+F10"` \| `"ControlOrMeta+F11"` \| `"ControlOrMeta+F12"` \| `"ControlOrMeta+Enter"` \| `"ControlOrMeta+Escape"` \| `"ControlOrMeta+Tab"` \| `"ControlOrMeta+Space"` \| `"ControlOrMeta+Backspace"` \| `"ControlOrMeta+Delete"` \| `"ControlOrMeta+Insert"` \| `"ControlOrMeta+Home"` \| `"ControlOrMeta+End"` \| `"ControlOrMeta+PageUp"` \| `"ControlOrMeta+PageDown"` \| `"ControlOrMeta+ArrowUp"` \| `"ControlOrMeta+ArrowDown"` \| `"ControlOrMeta+ArrowLeft"` \| `"ControlOrMeta+ArrowRight"` \| `"Alt+A"` \| `"Alt+B"` \| `"Alt+C"` \| `"Alt+D"` \| `"Alt+E"` \| `"Alt+F"` \| `"Alt+G"` \| `"Alt+H"` \| `"Alt+I"` \| `"Alt+J"` \| `"Alt+K"` \| `"Alt+L"` \| `"Alt+M"` \| `"Alt+N"` \| `"Alt+O"` \| `"Alt+P"` \| `"Alt+Q"` \| `"Alt+R"` \| `"Alt+S"` \| `"Alt+T"` \| `"Alt+U"` \| `"Alt+V"` \| `"Alt+W"` \| `"Alt+X"` \| `"Alt+Y"` \| `"Alt+Z"` \| `"Alt+0"` \| `"Alt+1"` \| `"Alt+2"` \| `"Alt+3"` \| `"Alt+4"` \| `"Alt+5"` \| `"Alt+6"` \| `"Alt+7"` \| `"Alt+8"` \| `"Alt+9"` \| `"Alt+F1"` \| `"Alt+F2"` \| `"Alt+F3"` \| `"Alt+F4"` \| `"Alt+F5"` \| `"Alt+F6"` \| `"Alt+F7"` \| `"Alt+F8"` \| `"Alt+F9"` \| `"Alt+F10"` \| `"Alt+F11"` \| `"Alt+F12"` \| `"Alt+Enter"` \| `"Alt+Escape"` \| `"Alt+Tab"` \| `"Alt+Space"` \| `"Alt+Backspace"` \| `"Alt+Delete"` \| `"Alt+Insert"` \| `"Alt+Home"` \| `"Alt+End"` \| `"Alt+PageUp"` \| `"Alt+PageDown"` \| `"Alt+ArrowUp"` \| `"Alt+ArrowDown"` \| `"Alt+ArrowLeft"` \| `"Alt+ArrowRight"` \| `"Shift+A"` \| `"Shift+B"` \| `"Shift+C"` \| `"Shift+D"` \| `"Shift+E"` \| `"Shift+F"` \| `"Shift+G"` \| `"Shift+H"` \| `"Shift+I"` \| `"Shift+J"` \| `"Shift+K"` \| `"Shift+L"` \| `"Shift+M"` \| `"Shift+N"` \| `"Shift+O"` \| `"Shift+P"` \| `"Shift+Q"` \| `"Shift+R"` \| `"Shift+S"` \| `"Shift+T"` \| `"Shift+U"` \| `"Shift+V"` \| `"Shift+W"` \| `"Shift+X"` \| `"Shift+Y"` \| `"Shift+Z"` \| `"Shift+0"` \| `"Shift+1"` \| `"Shift+2"` \| `"Shift+3"` \| `"Shift+4"` \| `"Shift+5"` \| `"Shift+6"` \| `"Shift+7"` \| `"Shift+8"` \| `"Shift+9"` \| `"Shift+F1"` \| `"Shift+F2"` \| `"Shift+F3"` \| `"Shift+F4"` \| `"Shift+F5"` \| `"Shift+F6"` \| `"Shift+F7"` \| `"Shift+F8"` \| `"Shift+F9"` \| `"Shift+F10"` \| `"Shift+F11"` \| `"Shift+F12"` \| `"Shift+Enter"` \| `"Shift+Escape"` \| `"Shift+Tab"` \| `"Shift+Space"` \| `"Shift+Backspace"` \| `"Shift+Delete"` \| `"Shift+Insert"` \| `"Shift+Home"` \| `"Shift+End"` \| `"Shift+PageUp"` \| `"Shift+PageDown"` \| `"Shift+ArrowUp"` \| `"Shift+ArrowDown"` \| `"Shift+ArrowLeft"` \| `"Shift+ArrowRight"` \| `"Alt+Shift+A"` \| `"Alt+Shift+B"` \| `"Alt+Shift+C"` \| `"Alt+Shift+D"` \| `"Alt+Shift+E"` \| `"Alt+Shift+F"` \| `"Alt+Shift+G"` \| `"Alt+Shift+H"` \| `"Alt+Shift+I"` \| `"Alt+Shift+J"` \| `"Alt+Shift+K"` \| `"Alt+Shift+L"` \| `"Alt+Shift+M"` \| `"Alt+Shift+N"` \| `"Alt+Shift+O"` \| `"Alt+Shift+P"` \| `"Alt+Shift+Q"` \| `"Alt+Shift+R"` \| `"Alt+Shift+S"` \| `"Alt+Shift+T"` \| `"Alt+Shift+U"` \| `"Alt+Shift+V"` \| `"Alt+Shift+W"` \| `"Alt+Shift+X"` \| `"Alt+Shift+Y"` \| `"Alt+Shift+Z"` \| `"Alt+Shift+0"` \| `"Alt+Shift+1"` \| `"Alt+Shift+2"` \| `"Alt+Shift+3"` \| `"Alt+Shift+4"` \| `"Alt+Shift+5"` \| `"Alt+Shift+6"` \| `"Alt+Shift+7"` \| `"Alt+Shift+8"` \| `"Alt+Shift+9"` \| `"Alt+Shift+F1"` \| `"Alt+Shift+F2"` \| `"Alt+Shift+F3"` \| `"Alt+Shift+F4"` \| `"Alt+Shift+F5"` \| `"Alt+Shift+F6"` \| `"Alt+Shift+F7"` \| `"Alt+Shift+F8"` \| `"Alt+Shift+F9"` \| `"Alt+Shift+F10"` \| `"Alt+Shift+F11"` \| `"Alt+Shift+F12"` \| `"Alt+Shift+Enter"` \| `"Alt+Shift+Escape"` \| `"Alt+Shift+Tab"` \| `"Alt+Shift+Space"` \| `"Alt+Shift+Backspace"` \| `"Alt+Shift+Delete"` \| `"Alt+Shift+Insert"` \| `"Alt+Shift+Home"` \| `"Alt+Shift+End"` \| `"Alt+Shift+PageUp"` \| `"Alt+Shift+PageDown"` \| `"Alt+Shift+ArrowUp"` \| `"Alt+Shift+ArrowDown"` \| `"Alt+Shift+ArrowLeft"` \| `"Alt+Shift+ArrowRight"` \| `"Control+Shift+A"` \| `"Control+Shift+B"` \| `"Control+Shift+C"` \| `"Control+Shift+D"` \| `"Control+Shift+E"` \| `"Control+Shift+F"` \| `"Control+Shift+G"` \| `"Control+Shift+H"` \| `"Control+Shift+I"` \| `"Control+Shift+J"` \| `"Control+Shift+K"` \| `"Control+Shift+L"` \| `"Control+Shift+M"` \| `"Control+Shift+N"` \| `"Control+Shift+O"` \| `"Control+Shift+P"` \| `"Control+Shift+Q"` \| `"Control+Shift+R"` \| `"Control+Shift+S"` \| `"Control+Shift+T"` \| `"Control+Shift+U"` \| `"Control+Shift+V"` \| `"Control+Shift+W"` \| `"Control+Shift+X"` \| `"Control+Shift+Y"` \| `"Control+Shift+Z"` \| `"Control+Shift+0"` \| `"Control+Shift+1"` \| `"Control+Shift+2"` \| `"Control+Shift+3"` \| `"Control+Shift+4"` \| `"Control+Shift+5"` \| `"Control+Shift+6"` \| `"Control+Shift+7"` \| `"Control+Shift+8"` \| `"Control+Shift+9"` \| `"Control+Shift+F1"` \| `"Control+Shift+F2"` \| `"Control+Shift+F3"` \| `"Control+Shift+F4"` \| `"Control+Shift+F5"` \| `"Control+Shift+F6"` \| `"Control+Shift+F7"` \| `"Control+Shift+F8"` \| `"Control+Shift+F9"` \| `"Control+Shift+F10"` \| `"Control+Shift+F11"` \| `"Control+Shift+F12"` \| `"Control+Shift+Enter"` \| `"Control+Shift+Escape"` \| `"Control+Shift+Tab"` \| `"Control+Shift+Space"` \| `"Control+Shift+Backspace"` \| `"Control+Shift+Delete"` \| `"Control+Shift+Insert"` \| `"Control+Shift+Home"` \| `"Control+Shift+End"` \| `"Control+Shift+PageUp"` \| `"Control+Shift+PageDown"` \| `"Control+Shift+ArrowUp"` \| `"Control+Shift+ArrowDown"` \| `"Control+Shift+ArrowLeft"` \| `"Control+Shift+ArrowRight"` \| `"Control+Alt+A"` \| `"Control+Alt+B"` \| `"Control+Alt+C"` \| `"Control+Alt+D"` \| `"Control+Alt+E"` \| `"Control+Alt+F"` \| `"Control+Alt+G"` \| `"Control+Alt+H"` \| `"Control+Alt+I"` \| `"Control+Alt+J"` \| `"Control+Alt+K"` \| `"Control+Alt+L"` \| `"Control+Alt+M"` \| `"Control+Alt+N"` \| `"Control+Alt+O"` \| `"Control+Alt+P"` \| `"Control+Alt+Q"` \| `"Control+Alt+R"` \| `"Control+Alt+S"` \| `"Control+Alt+T"` \| `"Control+Alt+U"` \| `"Control+Alt+V"` \| `"Control+Alt+W"` \| `"Control+Alt+X"` \| `"Control+Alt+Y"` \| `"Control+Alt+Z"` \| `"Control+Alt+0"` \| `"Control+Alt+1"` \| `"Control+Alt+2"` \| `"Control+Alt+3"` \| `"Control+Alt+4"` \| `"Control+Alt+5"` \| `"Control+Alt+6"` \| `"Control+Alt+7"` \| `"Control+Alt+8"` \| `"Control+Alt+9"` \| `"Control+Alt+F1"` \| `"Control+Alt+F2"` \| `"Control+Alt+F3"` \| `"Control+Alt+F4"` \| `"Control+Alt+F5"` \| `"Control+Alt+F6"` \| `"Control+Alt+F7"` \| `"Control+Alt+F8"` \| `"Control+Alt+F9"` \| `"Control+Alt+F10"` \| `"Control+Alt+F11"` \| `"Control+Alt+F12"` \| `"Control+Alt+Enter"` \| `"Control+Alt+Escape"` \| `"Control+Alt+Tab"` \| `"Control+Alt+Space"` \| `"Control+Alt+Backspace"` \| `"Control+Alt+Delete"` \| `"Control+Alt+Insert"` \| `"Control+Alt+Home"` \| `"Control+Alt+End"` \| `"Control+Alt+PageUp"` \| `"Control+Alt+PageDown"` \| `"Control+Alt+ArrowUp"` \| `"Control+Alt+ArrowDown"` \| `"Control+Alt+ArrowLeft"` \| `"Control+Alt+ArrowRight"` \| `"Control+Alt+Shift+A"` \| `"Control+Alt+Shift+B"` \| `"Control+Alt+Shift+C"` \| `"Control+Alt+Shift+D"` \| `"Control+Alt+Shift+E"` \| `"Control+Alt+Shift+F"` \| `"Control+Alt+Shift+G"` \| `"Control+Alt+Shift+H"` \| `"Control+Alt+Shift+I"` \| `"Control+Alt+Shift+J"` \| `"Control+Alt+Shift+K"` \| `"Control+Alt+Shift+L"` \| `"Control+Alt+Shift+M"` \| `"Control+Alt+Shift+N"` \| `"Control+Alt+Shift+O"` \| `"Control+Alt+Shift+P"` \| `"Control+Alt+Shift+Q"` \| `"Control+Alt+Shift+R"` \| `"Control+Alt+Shift+S"` \| `"Control+Alt+Shift+T"` \| `"Control+Alt+Shift+U"` \| `"Control+Alt+Shift+V"` \| `"Control+Alt+Shift+W"` \| `"Control+Alt+Shift+X"` \| `"Control+Alt+Shift+Y"` \| `"Control+Alt+Shift+Z"` \| `"Control+Alt+Shift+0"` \| `"Control+Alt+Shift+1"` \| `"Control+Alt+Shift+2"` \| `"Control+Alt+Shift+3"` \| `"Control+Alt+Shift+4"` \| `"Control+Alt+Shift+5"` \| `"Control+Alt+Shift+6"` \| `"Control+Alt+Shift+7"` \| `"Control+Alt+Shift+8"` \| `"Control+Alt+Shift+9"` \| `"Control+Alt+Shift+F1"` \| `"Control+Alt+Shift+F2"` \| `"Control+Alt+Shift+F3"` \| `"Control+Alt+Shift+F4"` \| `"Control+Alt+Shift+F5"` \| `"Control+Alt+Shift+F6"` \| `"Control+Alt+Shift+F7"` \| `"Control+Alt+Shift+F8"` \| `"Control+Alt+Shift+F9"` \| `"Control+Alt+Shift+F10"` \| `"Control+Alt+Shift+F11"` \| `"Control+Alt+Shift+F12"` \| `"Control+Alt+Shift+Enter"` \| `"Control+Alt+Shift+Escape"` \| `"Control+Alt+Shift+Tab"` \| `"Control+Alt+Shift+Space"` \| `"Control+Alt+Shift+Backspace"` \| `"Control+Alt+Shift+Delete"` \| `"Control+Alt+Shift+Insert"` \| `"Control+Alt+Shift+Home"` \| `"Control+Alt+Shift+End"` \| `"Control+Alt+Shift+PageUp"` \| `"Control+Alt+Shift+PageDown"` \| `"Control+Alt+Shift+ArrowUp"` \| `"Control+Alt+Shift+ArrowDown"` \| `"Control+Alt+Shift+ArrowLeft"` \| `"Control+Alt+Shift+ArrowRight"` \| `"Meta+Shift+A"` \| `"Meta+Shift+B"` \| `"Meta+Shift+C"` \| `"Meta+Shift+D"` \| `"Meta+Shift+E"` \| `"Meta+Shift+F"` \| `"Meta+Shift+G"` \| `"Meta+Shift+H"` \| `"Meta+Shift+I"` \| `"Meta+Shift+J"` \| `"Meta+Shift+K"` \| `"Meta+Shift+L"` \| `"Meta+Shift+M"` \| `"Meta+Shift+N"` \| `"Meta+Shift+O"` \| `"Meta+Shift+P"` \| `"Meta+Shift+Q"` \| `"Meta+Shift+R"` \| `"Meta+Shift+S"` \| `"Meta+Shift+T"` \| `"Meta+Shift+U"` \| `"Meta+Shift+V"` \| `"Meta+Shift+W"` \| `"Meta+Shift+X"` \| `"Meta+Shift+Y"` \| `"Meta+Shift+Z"` \| `"Meta+Shift+0"` \| `"Meta+Shift+1"` \| `"Meta+Shift+2"` \| `"Meta+Shift+3"` \| `"Meta+Shift+4"` \| `"Meta+Shift+5"` \| `"Meta+Shift+6"` \| `"Meta+Shift+7"` \| `"Meta+Shift+8"` \| `"Meta+Shift+9"` \| `"Meta+Shift+F1"` \| `"Meta+Shift+F2"` \| `"Meta+Shift+F3"` \| `"Meta+Shift+F4"` \| `"Meta+Shift+F5"` \| `"Meta+Shift+F6"` \| `"Meta+Shift+F7"` \| `"Meta+Shift+F8"` \| `"Meta+Shift+F9"` \| `"Meta+Shift+F10"` \| `"Meta+Shift+F11"` \| `"Meta+Shift+F12"` \| `"Meta+Shift+Enter"` \| `"Meta+Shift+Escape"` \| `"Meta+Shift+Tab"` \| `"Meta+Shift+Space"` \| `"Meta+Shift+Backspace"` \| `"Meta+Shift+Delete"` \| `"Meta+Shift+Insert"` \| `"Meta+Shift+Home"` \| `"Meta+Shift+End"` \| `"Meta+Shift+PageUp"` \| `"Meta+Shift+PageDown"` \| `"Meta+Shift+ArrowUp"` \| `"Meta+Shift+ArrowDown"` \| `"Meta+Shift+ArrowLeft"` \| `"Meta+Shift+ArrowRight"` \| `"Meta+Alt+A"` \| `"Meta+Alt+B"` \| `"Meta+Alt+C"` \| `"Meta+Alt+D"` \| `"Meta+Alt+E"` \| `"Meta+Alt+F"` \| `"Meta+Alt+G"` \| `"Meta+Alt+H"` \| `"Meta+Alt+I"` \| `"Meta+Alt+J"` \| `"Meta+Alt+K"` \| `"Meta+Alt+L"` \| `"Meta+Alt+M"` \| `"Meta+Alt+N"` \| `"Meta+Alt+O"` \| `"Meta+Alt+P"` \| `"Meta+Alt+Q"` \| `"Meta+Alt+R"` \| `"Meta+Alt+S"` \| `"Meta+Alt+T"` \| `"Meta+Alt+U"` \| `"Meta+Alt+V"` \| `"Meta+Alt+W"` \| `"Meta+Alt+X"` \| `"Meta+Alt+Y"` \| `"Meta+Alt+Z"` \| `"Meta+Alt+0"` \| `"Meta+Alt+1"` \| `"Meta+Alt+2"` \| `"Meta+Alt+3"` \| `"Meta+Alt+4"` \| `"Meta+Alt+5"` \| `"Meta+Alt+6"` \| `"Meta+Alt+7"` \| `"Meta+Alt+8"` \| `"Meta+Alt+9"` \| `"Meta+Alt+F1"` \| `"Meta+Alt+F2"` \| `"Meta+Alt+F3"` \| `"Meta+Alt+F4"` \| `"Meta+Alt+F5"` \| `"Meta+Alt+F6"` \| `"Meta+Alt+F7"` \| `"Meta+Alt+F8"` \| `"Meta+Alt+F9"` \| `"Meta+Alt+F10"` \| `"Meta+Alt+F11"` \| `"Meta+Alt+F12"` \| `"Meta+Alt+Enter"` \| `"Meta+Alt+Escape"` \| `"Meta+Alt+Tab"` \| `"Meta+Alt+Space"` \| `"Meta+Alt+Backspace"` \| `"Meta+Alt+Delete"` \| `"Meta+Alt+Insert"` \| `"Meta+Alt+Home"` \| `"Meta+Alt+End"` \| `"Meta+Alt+PageUp"` \| `"Meta+Alt+PageDown"` \| `"Meta+Alt+ArrowUp"` \| `"Meta+Alt+ArrowDown"` \| `"Meta+Alt+ArrowLeft"` \| `"Meta+Alt+ArrowRight"` \| `"Meta+Alt+Shift+A"` \| `"Meta+Alt+Shift+B"` \| `"Meta+Alt+Shift+C"` \| `"Meta+Alt+Shift+D"` \| `"Meta+Alt+Shift+E"` \| `"Meta+Alt+Shift+F"` \| `"Meta+Alt+Shift+G"` \| `"Meta+Alt+Shift+H"` \| `"Meta+Alt+Shift+I"` \| `"Meta+Alt+Shift+J"` \| `"Meta+Alt+Shift+K"` \| `"Meta+Alt+Shift+L"` \| `"Meta+Alt+Shift+M"` \| `"Meta+Alt+Shift+N"` \| `"Meta+Alt+Shift+O"` \| `"Meta+Alt+Shift+P"` \| `"Meta+Alt+Shift+Q"` \| `"Meta+Alt+Shift+R"` \| `"Meta+Alt+Shift+S"` \| `"Meta+Alt+Shift+T"` \| `"Meta+Alt+Shift+U"` \| `"Meta+Alt+Shift+V"` \| `"Meta+Alt+Shift+W"` \| `"Meta+Alt+Shift+X"` \| `"Meta+Alt+Shift+Y"` \| `"Meta+Alt+Shift+Z"` \| `"Meta+Alt+Shift+0"` \| `"Meta+Alt+Shift+1"` \| `"Meta+Alt+Shift+2"` \| `"Meta+Alt+Shift+3"` \| `"Meta+Alt+Shift+4"` \| `"Meta+Alt+Shift+5"` \| `"Meta+Alt+Shift+6"` \| `"Meta+Alt+Shift+7"` \| `"Meta+Alt+Shift+8"` \| `"Meta+Alt+Shift+9"` \| `"Meta+Alt+Shift+F1"` \| `"Meta+Alt+Shift+F2"` \| `"Meta+Alt+Shift+F3"` \| `"Meta+Alt+Shift+F4"` \| `"Meta+Alt+Shift+F5"` \| `"Meta+Alt+Shift+F6"` \| `"Meta+Alt+Shift+F7"` \| `"Meta+Alt+Shift+F8"` \| `"Meta+Alt+Shift+F9"` \| `"Meta+Alt+Shift+F10"` \| `"Meta+Alt+Shift+F11"` \| `"Meta+Alt+Shift+F12"` \| `"Meta+Alt+Shift+Enter"` \| `"Meta+Alt+Shift+Escape"` \| `"Meta+Alt+Shift+Tab"` \| `"Meta+Alt+Shift+Space"` \| `"Meta+Alt+Shift+Backspace"` \| `"Meta+Alt+Shift+Delete"` \| `"Meta+Alt+Shift+Insert"` \| `"Meta+Alt+Shift+Home"` \| `"Meta+Alt+Shift+End"` \| `"Meta+Alt+Shift+PageUp"` \| `"Meta+Alt+Shift+PageDown"` \| `"Meta+Alt+Shift+ArrowUp"` \| `"Meta+Alt+Shift+ArrowDown"` \| `"Meta+Alt+Shift+ArrowLeft"` \| `"Meta+Alt+Shift+ArrowRight"` \| `"ControlOrMeta+Shift+A"` \| `"ControlOrMeta+Shift+B"` \| `"ControlOrMeta+Shift+C"` \| `"ControlOrMeta+Shift+D"` \| `"ControlOrMeta+Shift+E"` \| `"ControlOrMeta+Shift+F"` \| `"ControlOrMeta+Shift+G"` \| `"ControlOrMeta+Shift+H"` \| `"ControlOrMeta+Shift+I"` \| `"ControlOrMeta+Shift+J"` \| `"ControlOrMeta+Shift+K"` \| `"ControlOrMeta+Shift+L"` \| `"ControlOrMeta+Shift+M"` \| `"ControlOrMeta+Shift+N"` \| `"ControlOrMeta+Shift+O"` \| `"ControlOrMeta+Shift+P"` \| `"ControlOrMeta+Shift+Q"` \| `"ControlOrMeta+Shift+R"` \| `"ControlOrMeta+Shift+S"` \| `"ControlOrMeta+Shift+T"` \| `"ControlOrMeta+Shift+U"` \| `"ControlOrMeta+Shift+V"` \| `"ControlOrMeta+Shift+W"` \| `"ControlOrMeta+Shift+X"` \| `"ControlOrMeta+Shift+Y"` \| `"ControlOrMeta+Shift+Z"` \| `"ControlOrMeta+Shift+0"` \| `"ControlOrMeta+Shift+1"` \| `"ControlOrMeta+Shift+2"` \| `"ControlOrMeta+Shift+3"` \| `"ControlOrMeta+Shift+4"` \| `"ControlOrMeta+Shift+5"` \| `"ControlOrMeta+Shift+6"` \| `"ControlOrMeta+Shift+7"` \| `"ControlOrMeta+Shift+8"` \| `"ControlOrMeta+Shift+9"` \| `"ControlOrMeta+Shift+F1"` \| `"ControlOrMeta+Shift+F2"` \| `"ControlOrMeta+Shift+F3"` \| `"ControlOrMeta+Shift+F4"` \| `"ControlOrMeta+Shift+F5"` \| `"ControlOrMeta+Shift+F6"` \| `"ControlOrMeta+Shift+F7"` \| `"ControlOrMeta+Shift+F8"` \| `"ControlOrMeta+Shift+F9"` \| `"ControlOrMeta+Shift+F10"` \| `"ControlOrMeta+Shift+F11"` \| `"ControlOrMeta+Shift+F12"` \| `"ControlOrMeta+Shift+Enter"` \| `"ControlOrMeta+Shift+Escape"` \| `"ControlOrMeta+Shift+Tab"` \| `"ControlOrMeta+Shift+Space"` \| `"ControlOrMeta+Shift+Backspace"` \| `"ControlOrMeta+Shift+Delete"` \| `"ControlOrMeta+Shift+Insert"` \| `"ControlOrMeta+Shift+Home"` \| `"ControlOrMeta+Shift+End"` \| `"ControlOrMeta+Shift+PageUp"` \| `"ControlOrMeta+Shift+PageDown"` \| `"ControlOrMeta+Shift+ArrowUp"` \| `"ControlOrMeta+Shift+ArrowDown"` \| `"ControlOrMeta+Shift+ArrowLeft"` \| `"ControlOrMeta+Shift+ArrowRight"` \| `"ControlOrMeta+Alt+A"` \| `"ControlOrMeta+Alt+B"` \| `"ControlOrMeta+Alt+C"` \| `"ControlOrMeta+Alt+D"` \| `"ControlOrMeta+Alt+E"` \| `"ControlOrMeta+Alt+F"` \| `"ControlOrMeta+Alt+G"` \| `"ControlOrMeta+Alt+H"` \| `"ControlOrMeta+Alt+I"` \| `"ControlOrMeta+Alt+J"` \| `"ControlOrMeta+Alt+K"` \| `"ControlOrMeta+Alt+L"` \| `"ControlOrMeta+Alt+M"` \| `"ControlOrMeta+Alt+N"` \| `"ControlOrMeta+Alt+O"` \| `"ControlOrMeta+Alt+P"` \| `"ControlOrMeta+Alt+Q"` \| `"ControlOrMeta+Alt+R"` \| `"ControlOrMeta+Alt+S"` \| `"ControlOrMeta+Alt+T"` \| `"ControlOrMeta+Alt+U"` \| `"ControlOrMeta+Alt+V"` \| `"ControlOrMeta+Alt+W"` \| `"ControlOrMeta+Alt+X"` \| `"ControlOrMeta+Alt+Y"` \| `"ControlOrMeta+Alt+Z"` \| `"ControlOrMeta+Alt+0"` \| `"ControlOrMeta+Alt+1"` \| `"ControlOrMeta+Alt+2"` \| `"ControlOrMeta+Alt+3"` \| `"ControlOrMeta+Alt+4"` \| `"ControlOrMeta+Alt+5"` \| `"ControlOrMeta+Alt+6"` \| `"ControlOrMeta+Alt+7"` \| `"ControlOrMeta+Alt+8"` \| `"ControlOrMeta+Alt+9"` \| `"ControlOrMeta+Alt+F1"` \| `"ControlOrMeta+Alt+F2"` \| `"ControlOrMeta+Alt+F3"` \| `"ControlOrMeta+Alt+F4"` \| `"ControlOrMeta+Alt+F5"` \| `"ControlOrMeta+Alt+F6"` \| `"ControlOrMeta+Alt+F7"` \| `"ControlOrMeta+Alt+F8"` \| `"ControlOrMeta+Alt+F9"` \| `"ControlOrMeta+Alt+F10"` \| `"ControlOrMeta+Alt+F11"` \| `"ControlOrMeta+Alt+F12"` \| `"ControlOrMeta+Alt+Enter"` \| `"ControlOrMeta+Alt+Escape"` \| `"ControlOrMeta+Alt+Tab"` \| `"ControlOrMeta+Alt+Space"` \| `"ControlOrMeta+Alt+Backspace"` \| `"ControlOrMeta+Alt+Delete"` \| `"ControlOrMeta+Alt+Insert"` \| `"ControlOrMeta+Alt+Home"` \| `"ControlOrMeta+Alt+End"` \| `"ControlOrMeta+Alt+PageUp"` \| `"ControlOrMeta+Alt+PageDown"` \| `"ControlOrMeta+Alt+ArrowUp"` \| `"ControlOrMeta+Alt+ArrowDown"` \| `"ControlOrMeta+Alt+ArrowLeft"` \| `"ControlOrMeta+Alt+ArrowRight"` \| `"ControlOrMeta+Alt+Shift+A"` \| `"ControlOrMeta+Alt+Shift+B"` \| `"ControlOrMeta+Alt+Shift+C"` \| `"ControlOrMeta+Alt+Shift+D"` \| `"ControlOrMeta+Alt+Shift+E"` \| `"ControlOrMeta+Alt+Shift+F"` \| `"ControlOrMeta+Alt+Shift+G"` \| `"ControlOrMeta+Alt+Shift+H"` \| `"ControlOrMeta+Alt+Shift+I"` \| `"ControlOrMeta+Alt+Shift+J"` \| `"ControlOrMeta+Alt+Shift+K"` \| `"ControlOrMeta+Alt+Shift+L"` \| `"ControlOrMeta+Alt+Shift+M"` \| `"ControlOrMeta+Alt+Shift+N"` \| `"ControlOrMeta+Alt+Shift+O"` \| `"ControlOrMeta+Alt+Shift+P"` \| `"ControlOrMeta+Alt+Shift+Q"` \| `"ControlOrMeta+Alt+Shift+R"` \| `"ControlOrMeta+Alt+Shift+S"` \| `"ControlOrMeta+Alt+Shift+T"` \| `"ControlOrMeta+Alt+Shift+U"` \| `"ControlOrMeta+Alt+Shift+V"` \| `"ControlOrMeta+Alt+Shift+W"` \| `"ControlOrMeta+Alt+Shift+X"` \| `"ControlOrMeta+Alt+Shift+Y"` \| `"ControlOrMeta+Alt+Shift+Z"` \| `"ControlOrMeta+Alt+Shift+0"` \| `"ControlOrMeta+Alt+Shift+1"` \| `"ControlOrMeta+Alt+Shift+2"` \| `"ControlOrMeta+Alt+Shift+3"` \| `"ControlOrMeta+Alt+Shift+4"` \| `"ControlOrMeta+Alt+Shift+5"` \| `"ControlOrMeta+Alt+Shift+6"` \| `"ControlOrMeta+Alt+Shift+7"` \| `"ControlOrMeta+Alt+Shift+8"` \| `"ControlOrMeta+Alt+Shift+9"` \| `"ControlOrMeta+Alt+Shift+F1"` \| `"ControlOrMeta+Alt+Shift+F2"` \| `"ControlOrMeta+Alt+Shift+F3"` \| `"ControlOrMeta+Alt+Shift+F4"` \| `"ControlOrMeta+Alt+Shift+F5"` \| `"ControlOrMeta+Alt+Shift+F6"` \| `"ControlOrMeta+Alt+Shift+F7"` \| `"ControlOrMeta+Alt+Shift+F8"` \| `"ControlOrMeta+Alt+Shift+F9"` \| `"ControlOrMeta+Alt+Shift+F10"` \| `"ControlOrMeta+Alt+Shift+F11"` \| `"ControlOrMeta+Alt+Shift+F12"` \| `"ControlOrMeta+Alt+Shift+Enter"` \| `"ControlOrMeta+Alt+Shift+Escape"` \| `"ControlOrMeta+Alt+Shift+Tab"` \| `"ControlOrMeta+Alt+Shift+Space"` \| `"ControlOrMeta+Alt+Shift+Backspace"` \| `"ControlOrMeta+Alt+Shift+Delete"` \| `"ControlOrMeta+Alt+Shift+Insert"` \| `"ControlOrMeta+Alt+Shift+Home"` \| `"ControlOrMeta+Alt+Shift+End"` \| `"ControlOrMeta+Alt+Shift+PageUp"` \| `"ControlOrMeta+Alt+Shift+PageDown"` \| `"ControlOrMeta+Alt+Shift+ArrowUp"` \| `"ControlOrMeta+Alt+Shift+ArrowDown"` \| `"ControlOrMeta+Alt+Shift+ArrowLeft"` \| `"ControlOrMeta+Alt+Shift+ArrowRight"`

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](../../index/interfaces/IEventListener.md)

##### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`onKeyDown`](../../index/interfaces/IWebPageProvider.md#onkeydown)

#### Call Signature

> **onKeyDown**(`handler`): [`IEventListener`](../../index/interfaces/IEventListener.md)

Calls `handler` for each key that goes down.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](../../index/interfaces/IEventListener.md)

##### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`onKeyDown`](../../index/interfaces/IWebPageProvider.md#onkeydown)

#### Call Signature

> **onKeyDown**\<`S`\>(`selector`, `handler`): [`IEventListener`](../../index/interfaces/IEventListener.md)

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../../index/type-aliases/ElementSelector.md)\<`S`\>

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](../../index/interfaces/IEventListener.md)

##### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`onKeyDown`](../../index/interfaces/IWebPageProvider.md#onkeydown)

***

### onKeyUp()

#### Call Signature

> **onKeyUp**(`handler`): [`IEventListener`](../../index/interfaces/IEventListener.md)

Calls `handler` for each key that goes up.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](../../index/interfaces/IEventListener.md)

##### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`onKeyUp`](../../index/interfaces/IWebPageProvider.md#onkeyup)

#### Call Signature

> **onKeyUp**\<`S`\>(`selector`, `handler`): [`IEventListener`](../../index/interfaces/IEventListener.md)

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../../index/type-aliases/ElementSelector.md)\<`S`\>

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](../../index/interfaces/IEventListener.md)

##### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`onKeyUp`](../../index/interfaces/IWebPageProvider.md#onkeyup)

***

### onOpenChanged()

> **onOpenChanged**\<`S`\>(`selector`, `handler`): [`IEventListener`](../../index/interfaces/IEventListener.md)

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

[`IEventListener`](../../index/interfaces/IEventListener.md)

#### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`onOpenChanged`](../../index/interfaces/IWebPageProvider.md#onopenchanged)

***

### onPointerDown()

#### Call Signature

> **onPointerDown**(`handler`): [`IEventListener`](../../index/interfaces/IEventListener.md)

Calls `handler` for each button that goes down.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](../../index/interfaces/IEventListener.md)

##### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`onPointerDown`](../../index/interfaces/IWebPageProvider.md#onpointerdown)

#### Call Signature

> **onPointerDown**\<`S`\>(`selector`, `handler`): [`IEventListener`](../../index/interfaces/IEventListener.md)

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../../index/type-aliases/ElementSelector.md)\<`S`\>

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](../../index/interfaces/IEventListener.md)

##### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`onPointerDown`](../../index/interfaces/IWebPageProvider.md#onpointerdown)

***

### onPointerEnter()

> **onPointerEnter**\<`S`\>(`selector`, `handler`): [`IEventListener`](../../index/interfaces/IEventListener.md)

Calls `handler` when the pointer comes over the element, or anything inside.

#### Type Parameters

##### S

`S` *extends* `string`

#### Parameters

##### selector

[`ElementSelector`](../../index/type-aliases/ElementSelector.md)\<`S`\>

##### handler

(`event`) => `void`

#### Returns

[`IEventListener`](../../index/interfaces/IEventListener.md)

#### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`onPointerEnter`](../../index/interfaces/IWebPageProvider.md#onpointerenter)

***

### onPointerLeave()

> **onPointerLeave**\<`S`\>(`selector`, `handler`): [`IEventListener`](../../index/interfaces/IEventListener.md)

Calls `handler` when the pointer leaves the element, and all that is inside.

#### Type Parameters

##### S

`S` *extends* `string`

#### Parameters

##### selector

[`ElementSelector`](../../index/type-aliases/ElementSelector.md)\<`S`\>

##### handler

(`event`) => `void`

#### Returns

[`IEventListener`](../../index/interfaces/IEventListener.md)

#### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`onPointerLeave`](../../index/interfaces/IWebPageProvider.md#onpointerleave)

***

### onPointerMove()

#### Call Signature

> **onPointerMove**(`handler`): [`IEventListener`](../../index/interfaces/IEventListener.md)

Calls `handler` for each move of the pointer.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](../../index/interfaces/IEventListener.md)

##### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`onPointerMove`](../../index/interfaces/IWebPageProvider.md#onpointermove)

#### Call Signature

> **onPointerMove**\<`S`\>(`selector`, `handler`): [`IEventListener`](../../index/interfaces/IEventListener.md)

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../../index/type-aliases/ElementSelector.md)\<`S`\>

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](../../index/interfaces/IEventListener.md)

##### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`onPointerMove`](../../index/interfaces/IWebPageProvider.md#onpointermove)

***

### onPointerUp()

#### Call Signature

> **onPointerUp**(`handler`): [`IEventListener`](../../index/interfaces/IEventListener.md)

Calls `handler` for each button that goes up.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](../../index/interfaces/IEventListener.md)

##### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`onPointerUp`](../../index/interfaces/IWebPageProvider.md#onpointerup)

#### Call Signature

> **onPointerUp**\<`S`\>(`selector`, `handler`): [`IEventListener`](../../index/interfaces/IEventListener.md)

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../../index/type-aliases/ElementSelector.md)\<`S`\>

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](../../index/interfaces/IEventListener.md)

##### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`onPointerUp`](../../index/interfaces/IWebPageProvider.md#onpointerup)

***

### onUnfocused()

> **onUnfocused**\<`S`\>(`selector`, `handler`): [`IEventListener`](../../index/interfaces/IEventListener.md)

Calls `handler` when the element loses the focus.

#### Type Parameters

##### S

`S` *extends* `string`

#### Parameters

##### selector

[`ElementSelector`](../../index/type-aliases/ElementSelector.md)\<`S`\>

##### handler

(`event`) => `void`

#### Returns

[`IEventListener`](../../index/interfaces/IEventListener.md)

#### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`onUnfocused`](../../index/interfaces/IWebPageProvider.md#onunfocused)

***

### onValueChanged()

#### Call Signature

> **onValueChanged**(`handler`): [`IEventListener`](../../index/interfaces/IEventListener.md)

Calls `handler` once a change is done: for a text field, on Enter or when it loses the focus.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](../../index/interfaces/IEventListener.md)

##### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`onValueChanged`](../../index/interfaces/IWebPageProvider.md#onvaluechanged)

#### Call Signature

> **onValueChanged**\<`S`\>(`selector`, `handler`): [`IEventListener`](../../index/interfaces/IEventListener.md)

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../../index/type-aliases/ElementSelector.md)\<`S`\>

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](../../index/interfaces/IEventListener.md)

##### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`onValueChanged`](../../index/interfaces/IWebPageProvider.md#onvaluechanged)

***

### onValueChanging()

#### Call Signature

> **onValueChanging**(`handler`): [`IEventListener`](../../index/interfaces/IEventListener.md)

Calls `handler` for each change, e.g. each character.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](../../index/interfaces/IEventListener.md)

##### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`onValueChanging`](../../index/interfaces/IWebPageProvider.md#onvaluechanging)

#### Call Signature

> **onValueChanging**\<`S`\>(`selector`, `handler`): [`IEventListener`](../../index/interfaces/IEventListener.md)

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../../index/type-aliases/ElementSelector.md)\<`S`\>

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](../../index/interfaces/IEventListener.md)

##### Inherited from

[`IWebPageProvider`](../../index/interfaces/IWebPageProvider.md).[`onValueChanging`](../../index/interfaces/IWebPageProvider.md#onvaluechanging)
