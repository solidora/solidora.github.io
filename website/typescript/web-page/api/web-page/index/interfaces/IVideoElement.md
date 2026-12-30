[@solidora/web-page](../../index.md) / [index](../index.md) / IVideoElement

# Interface: IVideoElement

A video.

## Extends

- [`IMediaElement`](IMediaElement.md)\<`"video"`\>

## Properties

### accessKey

> **accessKey**: `string`

The key that goes to it, with others that depend on the browser.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`accessKey`](IMediaElement.md#accesskey)

***

### ariaAtomic

> **ariaAtomic**: `boolean`

Whether a change is read with all that is around it.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaAtomic`](IMediaElement.md#ariaatomic)

***

### ariaAutoComplete

> **ariaAutoComplete**: `"none"` \| `"list"` \| `"inline"` \| `"both"` \| `undefined`

How a field suggests the end of what the user writes, e.g. `"list"`.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaAutoComplete`](IMediaElement.md#ariaautocomplete)

***

### ariaBrailleLabel

> **ariaBrailleLabel**: `string`

Its name, in braille.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaBrailleLabel`](IMediaElement.md#ariabraillelabel)

***

### ariaBrailleRoleDescription

> **ariaBrailleRoleDescription**: `string`

What it is, in braille.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaBrailleRoleDescription`](IMediaElement.md#ariabrailleroledescription)

***

### ariaBusy

> **ariaBusy**: `boolean`

Whether it is still changing.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaBusy`](IMediaElement.md#ariabusy)

***

### ariaChecked

> **ariaChecked**: `boolean` \| `"mixed"`

Whether it is checked. `"mixed"` is for a part of what it stands for.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaChecked`](IMediaElement.md#ariachecked)

***

### ariaColCount

> **ariaColCount**: `number` \| `undefined`

How many columns the whole table has.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaColCount`](IMediaElement.md#ariacolcount)

***

### ariaColIndex

> **ariaColIndex**: `number` \| `undefined`

Its column in the whole table.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaColIndex`](IMediaElement.md#ariacolindex)

***

### ariaColIndexText

> **ariaColIndexText**: `string`

Its column, as a text.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaColIndexText`](IMediaElement.md#ariacolindextext)

***

### ariaColSpan

> **ariaColSpan**: `number` \| `undefined`

How many columns it takes.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaColSpan`](IMediaElement.md#ariacolspan)

***

### ariaCurrent

> **ariaCurrent**: `boolean` \| `"time"` \| `"date"` \| `"step"` \| `"page"` \| `"location"`

Whether it is the current one, e.g. `"page"` for a link.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaCurrent`](IMediaElement.md#ariacurrent)

***

### ariaDescription

> **ariaDescription**: `string`

What describes it.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaDescription`](IMediaElement.md#ariadescription)

***

### ariaDisabled

> **ariaDisabled**: `boolean`

Whether the user can't use it. Unlike `disabled`, it doesn't prevent anything.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaDisabled`](IMediaElement.md#ariadisabled)

***

### ariaExpanded

> **ariaExpanded**: `boolean`

Whether what it opens is open.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaExpanded`](IMediaElement.md#ariaexpanded)

***

### ariaHasPopup

> **ariaHasPopup**: `boolean` \| `"dialog"` \| `"menu"` \| `"grid"` \| `"listbox"` \| `"tree"`

What it opens, e.g. `"menu"`. `true` is a menu too.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaHasPopup`](IMediaElement.md#ariahaspopup)

***

### ariaHidden

> **ariaHidden**: `boolean`

Whether assistive tools ignore it.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaHidden`](IMediaElement.md#ariahidden)

***

### ariaInvalid

> **ariaInvalid**: `boolean` \| `"grammar"` \| `"spelling"`

Whether its value is wrong, or how, e.g. `"spelling"`.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaInvalid`](IMediaElement.md#ariainvalid)

***

### ariaKeyShortcuts

> **ariaKeyShortcuts**: `string`

The shortcuts to it, e.g. `"Control+S"`.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaKeyShortcuts`](IMediaElement.md#ariakeyshortcuts)

***

### ariaLabel

> **ariaLabel**: `string`

Its name, when no text on the page gives it.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaLabel`](IMediaElement.md#arialabel)

***

### ariaLevel

> **ariaLevel**: `number` \| `undefined`

Its level, e.g. of a title.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaLevel`](IMediaElement.md#arialevel)

***

### ariaLive

> **ariaLive**: `"assertive"` \| `"polite"` \| `"off"` \| `undefined`

How soon its changes are read, e.g. `"polite"`.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaLive`](IMediaElement.md#arialive)

***

### ariaModal

> **ariaModal**: `boolean`

Whether the user can only use it while it is open.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaModal`](IMediaElement.md#ariamodal)

***

### ariaMultiLine

> **ariaMultiLine**: `boolean`

Whether it takes several lines.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaMultiLine`](IMediaElement.md#ariamultiline)

***

### ariaMultiSelectable

> **ariaMultiSelectable**: `boolean`

Whether several of its items can be selected.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaMultiSelectable`](IMediaElement.md#ariamultiselectable)

***

### ariaOrientation

> **ariaOrientation**: `"horizontal"` \| `"vertical"` \| `undefined`

`"horizontal"` or `"vertical"`.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaOrientation`](IMediaElement.md#ariaorientation)

***

### ariaPlaceholder

> **ariaPlaceholder**: `string`

An example of what to write in it.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaPlaceholder`](IMediaElement.md#ariaplaceholder)

***

### ariaPosInSet

> **ariaPosInSet**: `number` \| `undefined`

Its place in the whole list.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaPosInSet`](IMediaElement.md#ariaposinset)

***

### ariaPressed

> **ariaPressed**: `boolean` \| `"mixed"`

Whether it is pressed. `"mixed"` is for a part of what it stands for.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaPressed`](IMediaElement.md#ariapressed)

***

### ariaReadOnly

> **ariaReadOnly**: `boolean`

Whether the user can't change its value.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaReadOnly`](IMediaElement.md#ariareadonly)

***

### ariaRelevant

> **ariaRelevant**: `"text"` \| `"additions"` \| `"removals"` \| `"all"` \| `"additions text"` \| `undefined`

Which of its changes are read, e.g. `"additions"`. For others together, use `setAttribute`.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaRelevant`](IMediaElement.md#ariarelevant)

***

### ariaRequired

> **ariaRequired**: `boolean`

Whether it needs a value.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaRequired`](IMediaElement.md#ariarequired)

***

### ariaRoleDescription

> **ariaRoleDescription**: `string`

What it is, in words.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaRoleDescription`](IMediaElement.md#ariaroledescription)

***

### ariaRowCount

> **ariaRowCount**: `number` \| `undefined`

How many rows the whole table has.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaRowCount`](IMediaElement.md#ariarowcount)

***

### ariaRowIndex

> **ariaRowIndex**: `number` \| `undefined`

Its row in the whole table.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaRowIndex`](IMediaElement.md#ariarowindex)

***

### ariaRowIndexText

> **ariaRowIndexText**: `string`

Its row, as a text.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaRowIndexText`](IMediaElement.md#ariarowindextext)

***

### ariaRowSpan

> **ariaRowSpan**: `number` \| `undefined`

How many rows it takes.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaRowSpan`](IMediaElement.md#ariarowspan)

***

### ariaSelected

> **ariaSelected**: `boolean`

Whether it is selected.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaSelected`](IMediaElement.md#ariaselected)

***

### ariaSetSize

> **ariaSetSize**: `number` \| `undefined`

How many items the whole list has.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaSetSize`](IMediaElement.md#ariasetsize)

***

### ariaSort

> **ariaSort**: `"none"` \| `"ascending"` \| `"descending"` \| `"other"` \| `undefined`

How it is sorted, e.g. `"ascending"`.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaSort`](IMediaElement.md#ariasort)

***

### ariaValueMax

> **ariaValueMax**: `number` \| `undefined`

The highest value.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaValueMax`](IMediaElement.md#ariavaluemax)

***

### ariaValueMin

> **ariaValueMin**: `number` \| `undefined`

The lowest value.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaValueMin`](IMediaElement.md#ariavaluemin)

***

### ariaValueNow

> **ariaValueNow**: `number` \| `undefined`

Its value.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaValueNow`](IMediaElement.md#ariavaluenow)

***

### ariaValueText

> **ariaValueText**: `string`

Its value, as a text.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`ariaValueText`](IMediaElement.md#ariavaluetext)

***

### autoplay

> **autoplay**: `boolean`

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`autoplay`](IMediaElement.md#autoplay)

***

### classList

> `readonly` **classList**: [`IClassList`](IClassList.md)

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`classList`](IMediaElement.md#classlist)

***

### contentEditable

> **contentEditable**: `boolean` \| `"plaintext-only"` \| `undefined`

Whether the user can write in it. `undefined` when only its parents say it.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`contentEditable`](IMediaElement.md#contenteditable)

***

### controls

> **controls**: `boolean`

Whether the browser shows its buttons.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`controls`](IMediaElement.md#controls)

***

### crossOrigin

> **crossOrigin**: [`CrossOrigin`](../type-aliases/CrossOrigin.md) \| `undefined`

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`crossOrigin`](IMediaElement.md#crossorigin)

***

### dir

> **dir**: `"ltr"` \| `"rtl"` \| `"auto"` \| `undefined`

The direction of its text.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`dir`](IMediaElement.md#dir)

***

### draggable

> **draggable**: `boolean` \| `undefined`

Whether the user can drag it. `undefined` when it depends on its kind.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`draggable`](IMediaElement.md#draggable)

***

### enterKeyHint

> **enterKeyHint**: `"search"` \| `"enter"` \| `"done"` \| `"go"` \| `"next"` \| `"previous"` \| `"send"` \| `undefined`

What the Enter key of a phone says.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`enterKeyHint`](IMediaElement.md#enterkeyhint)

***

### hidden

> **hidden**: `boolean`

Whether it has the "hidden" attribute. Styles can hide it too, which this doesn't say.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`hidden`](IMediaElement.md#hidden)

***

### id

> **id**: `string`

Empty when the element has none.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`id`](IMediaElement.md#id)

***

### inert

> **inert**: `boolean`

Whether the user can't use it, nor anything inside.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`inert`](IMediaElement.md#inert)

***

### inputMode

> **inputMode**: `"search"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"none"` \| `"numeric"` \| `"decimal"` \| `undefined`

The keyboard that a phone shows.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`inputMode`](IMediaElement.md#inputmode)

***

### kind

> `readonly` **kind**: `"video"`

What it is, which TypeScript can use: `if (element.kind === "checkbox") element.checked`.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`kind`](IMediaElement.md#kind)

***

### lang

> **lang**: `string`

The language of its text, e.g. `"fr"`. Empty when the element has none of its own.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`lang`](IMediaElement.md#lang)

***

### loop

> **loop**: `boolean`

Whether it starts again at its end.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`loop`](IMediaElement.md#loop)

***

### poster

> **poster**: `string`

The image to show first, as it is written.

***

### preload

> **preload**: `"auto"` \| `"none"` \| `"metadata"` \| `undefined`

What to load before it plays. `undefined` when the browser chooses.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`preload`](IMediaElement.md#preload)

***

### role

> **role**: `"article"` \| `"blockquote"` \| `"caption"` \| `"code"` \| `"dialog"` \| `"figure"` \| `"form"` \| `"img"` \| `"main"` \| `"mark"` \| `"menu"` \| `"meter"` \| `"search"` \| `"strong"` \| `"table"` \| `"time"` \| `"button"` \| `"checkbox"` \| `"option"` \| `"radio"` \| `"none"` \| `"alert"` \| `"alertdialog"` \| `"application"` \| `"banner"` \| `"cell"` \| `"columnheader"` \| `"combobox"` \| `"complementary"` \| `"contentinfo"` \| `"definition"` \| `"deletion"` \| `"directory"` \| `"document"` \| `"emphasis"` \| `"feed"` \| `"generic"` \| `"grid"` \| `"gridcell"` \| `"group"` \| `"heading"` \| `"insertion"` \| `"link"` \| `"list"` \| `"listbox"` \| `"listitem"` \| `"log"` \| `"marquee"` \| `"math"` \| `"menubar"` \| `"menuitem"` \| `"menuitemcheckbox"` \| `"menuitemradio"` \| `"navigation"` \| `"note"` \| `"paragraph"` \| `"presentation"` \| `"progressbar"` \| `"radiogroup"` \| `"region"` \| `"row"` \| `"rowgroup"` \| `"rowheader"` \| `"scrollbar"` \| `"searchbox"` \| `"separator"` \| `"slider"` \| `"spinbutton"` \| `"status"` \| `"subscript"` \| `"superscript"` \| `"switch"` \| `"tab"` \| `"tablist"` \| `"tabpanel"` \| `"term"` \| `"textbox"` \| `"timer"` \| `"toolbar"` \| `"tooltip"` \| `"tree"` \| `"treegrid"` \| `"treeitem"` \| `"doc-abstract"` \| `"doc-acknowledgments"` \| `"doc-afterword"` \| `"doc-appendix"` \| `"doc-backlink"` \| `"doc-biblioentry"` \| `"doc-bibliography"` \| `"doc-biblioref"` \| `"doc-chapter"` \| `"doc-colophon"` \| `"doc-conclusion"` \| `"doc-cover"` \| `"doc-credit"` \| `"doc-credits"` \| `"doc-dedication"` \| `"doc-endnote"` \| `"doc-endnotes"` \| `"doc-epigraph"` \| `"doc-epilogue"` \| `"doc-errata"` \| `"doc-example"` \| `"doc-footnote"` \| `"doc-foreword"` \| `"doc-glossary"` \| `"doc-glossref"` \| `"doc-index"` \| `"doc-introduction"` \| `"doc-noteref"` \| `"doc-notice"` \| `"doc-pagebreak"` \| `"doc-pagefooter"` \| `"doc-pageheader"` \| `"doc-pagelist"` \| `"doc-part"` \| `"doc-preface"` \| `"doc-prologue"` \| `"doc-pullquote"` \| `"doc-qna"` \| `"doc-subtitle"` \| `"doc-tip"` \| `"doc-toc"` \| `"graphics-document"` \| `"graphics-object"` \| `"graphics-symbol"` \| `undefined`

What it is for assistive tools, e.g. `"menu"`, when its kind doesn't say it.
For several, use `setAttribute`.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`role`](IMediaElement.md#role)

***

### spellcheck

> **spellcheck**: `boolean` \| `undefined`

Whether the browser checks the spelling. `undefined` when it chooses.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`spellcheck`](IMediaElement.md#spellcheck)

***

### src

> **src**: `string`

As it is written: the DOM gives the whole address instead.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`src`](IMediaElement.md#src)

***

### textContent

> **textContent**: `string`

The text of the element and of what it contains. Setting it replaces everything inside.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`textContent`](IMediaElement.md#textcontent)

***

### title

> **title**: `string`

The text that a browser shows next to the pointer. Empty when the element has none.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`title`](IMediaElement.md#title)

***

### translate

> **translate**: `boolean` \| `undefined`

Whether a tool can translate it. `undefined` when only its parents say it.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`translate`](IMediaElement.md#translate)

## Methods

### append()

> **append**(...`children`): `void`

Adds `children` at the end. One that is already on the page moves.

#### Parameters

##### children

...readonly [`IElement`](IElement.md)\<keyof [`WebPageElements`](WebPageElements.md)\>[]

#### Returns

`void`

#### Throws

If one is the body, contains this element, or comes from another page.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`append`](IMediaElement.md#append)

***

### blur()

> **blur**(): `void`

Takes the focus away from it.

#### Returns

`void`

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`blur`](IMediaElement.md#blur)

***

### closest()

> **closest**\<`K`\>(`kind`): [`WebPageElements`](WebPageElements.md)\[`K`\] \| `undefined`

The element itself, or its nearest parent, of this kind.

#### Type Parameters

##### K

`K` *extends* keyof [`WebPageElements`](WebPageElements.md)

#### Parameters

##### kind

`K`

#### Returns

[`WebPageElements`](WebPageElements.md)\[`K`\] \| `undefined`

#### Throws

If `kind` is unknown.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`closest`](IMediaElement.md#closest)

***

### focus()

> **focus**(): `void`

Gives it the focus, if it can have it.

#### Returns

`void`

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`focus`](IMediaElement.md#focus)

***

### getAttribute()

> **getAttribute**(`name`): `string` \| `undefined`

`undefined` when the element doesn't have it.

#### Parameters

##### name

`string`

#### Returns

`string` \| `undefined`

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`getAttribute`](IMediaElement.md#getattribute)

***

### getElements()

#### Call Signature

> **getElements**\<`K`\>(`kind`, `filter?`): readonly [`WebPageElements`](WebPageElements.md)\[`K`\][]

Every element of this kind inside, in page order, or an empty list. The list doesn't change
afterwards. `filter` keeps only those that have some classes and attributes.

##### Type Parameters

###### K

`K` *extends* keyof [`WebPageElements`](WebPageElements.md)

##### Parameters

###### kind

`K`

###### filter?

[`IElementFilter`](IElementFilter.md)

##### Returns

readonly [`WebPageElements`](WebPageElements.md)\[`K`\][]

##### Throws

If `kind` is unknown, or `filter` has a wrong class or attribute.

##### Inherited from

[`IMediaElement`](IMediaElement.md).[`getElements`](IMediaElement.md#getelements)

#### Call Signature

> **getElements**\<`S`\>(`selector`): readonly [`SelectableElements`](SelectableElements.md)\[`Extract`\<`LastKindsOf`\<`WithoutValues`\<`S`, `"number"` \| `"search"` \| `"time"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"` \| `"button"`\>\>, [`TypedInput`](../type-aliases/TypedInput.md)\<`"number"` \| `"search"` \| `"time"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"` \| `"button"`\> \| keyof WebPageElements\>\][]

Every element inside that a CSS selector finds, in page order, or an empty list, e.g.
`getElements("ul#tasks > li.done")` or `getElements("input[required], textarea")`. As in the
DOM, the first parts of the selector can be outside of this element.

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../type-aliases/ElementSelector.md)\<`S`\>

##### Returns

readonly [`SelectableElements`](SelectableElements.md)\[`Extract`\<`LastKindsOf`\<`WithoutValues`\<`S`, `"number"` \| `"search"` \| `"time"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"` \| `"button"`\>\>, [`TypedInput`](../type-aliases/TypedInput.md)\<`"number"` \| `"search"` \| `"time"` \| `"text"` \| `"tel"` \| `"url"` \| `"email"` \| `"password"` \| `"range"` \| `"date"` \| `"month"` \| `"week"` \| `"datetime-local"` \| `"color"` \| `"file"` \| `"hidden"` \| `"submit"` \| `"image"` \| `"reset"` \| `"button"`\> \| keyof WebPageElements\>\][]

##### Throws

If `selector` is not one that `ElementSelector` accepts.

##### Inherited from

[`IMediaElement`](IMediaElement.md).[`getElements`](IMediaElement.md#getelements)

***

### onBlur()

> **onBlur**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` when the element loses the focus.

#### Parameters

##### handler

(`event`) => `void`

#### Returns

[`IEventListener`](IEventListener.md)

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`onBlur`](IMediaElement.md#onblur)

***

### onChange()

> **onChange**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` once a change is done: for a text field, on Enter or when it loses the focus.

#### Parameters

##### handler

(`event`) => `void`

#### Returns

[`IEventListener`](IEventListener.md)

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`onChange`](IMediaElement.md#onchange)

***

### onClick()

> **onClick**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` for each click of the main button. Disabled controls have none.

#### Parameters

##### handler

(`event`) => `void`

#### Returns

[`IEventListener`](IEventListener.md)

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`onClick`](IMediaElement.md#onclick)

***

### onFocus()

> **onFocus**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` when the element gets the focus.

#### Parameters

##### handler

(`event`) => `void`

#### Returns

[`IEventListener`](IEventListener.md)

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`onFocus`](IMediaElement.md#onfocus)

***

### onInput()

> **onInput**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` for each change, e.g. each character.

#### Parameters

##### handler

(`event`) => `void`

#### Returns

[`IEventListener`](IEventListener.md)

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`onInput`](IMediaElement.md#oninput)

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

##### Throws

If `shortcut` is not one, or `handler` is not a function.

##### Inherited from

[`IMediaElement`](IMediaElement.md).[`onKeyDown`](IMediaElement.md#onkeydown)

#### Call Signature

> **onKeyDown**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` for each key that goes down.

##### Parameters

###### handler

(`event`) => `void`

##### Returns

[`IEventListener`](IEventListener.md)

##### Throws

If `handler` is not a function.

##### Inherited from

[`IMediaElement`](IMediaElement.md).[`onKeyDown`](IMediaElement.md#onkeydown)

***

### onKeyUp()

> **onKeyUp**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` for each key that goes up.

#### Parameters

##### handler

(`event`) => `void`

#### Returns

[`IEventListener`](IEventListener.md)

#### Throws

If `handler` is not a function.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`onKeyUp`](IMediaElement.md#onkeyup)

***

### onPointerDown()

> **onPointerDown**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` for each button that goes down.

#### Parameters

##### handler

(`event`) => `void`

#### Returns

[`IEventListener`](IEventListener.md)

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`onPointerDown`](IMediaElement.md#onpointerdown)

***

### onPointerMove()

> **onPointerMove**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` for each move of the pointer.

#### Parameters

##### handler

(`event`) => `void`

#### Returns

[`IEventListener`](IEventListener.md)

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`onPointerMove`](IMediaElement.md#onpointermove)

***

### onPointerUp()

> **onPointerUp**(`handler`): [`IEventListener`](IEventListener.md)

Calls `handler` for each button that goes up.

#### Parameters

##### handler

(`event`) => `void`

#### Returns

[`IEventListener`](IEventListener.md)

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`onPointerUp`](IMediaElement.md#onpointerup)

***

### prepareSwap()

> **prepareSwap**(`prepare`): `Promise`\<[`IPreparedSwap`](IPreparedSwap.md)\<`IVideoElement`\>\>

Prepares a new version of this element, to show it later in one go with `swap()`. `prepare` gets
a copy of this element with nothing inside, which isn't on the page: it fills it, and can be
async. The browser then draws it without showing it, so that `swap()` is fast.

What has the same id and kind in both versions keeps its focus, its scroll position and what
the user typed, checked or chose. Listeners stay on the old elements.

#### Parameters

##### prepare

(`next`) => `void` \| `Promise`\<`void`\>

#### Returns

`Promise`\<[`IPreparedSwap`](IPreparedSwap.md)\<`IVideoElement`\>\>

#### Throws

If this element isn't on the page. As for any other error, the promise rejects.

#### Throws

If it is the body.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`prepareSwap`](IMediaElement.md#prepareswap)

***

### remove()

> **remove**(): `void`

Takes the element off the page. It can be appended again.

#### Returns

`void`

#### Throws

If it is the body.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`remove`](IMediaElement.md#remove)

***

### removeAttribute()

> **removeAttribute**(`name`): `void`

#### Parameters

##### name

`string`

#### Returns

`void`

#### Throws

If this would change the kind, e.g. the "type" of a checkbox.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`removeAttribute`](IMediaElement.md#removeattribute)

***

### setAttribute()

> **setAttribute**(`name`, `value`): `void`

#### Parameters

##### name

`string`

##### value

`string`

#### Returns

`void`

#### Throws

If this would change the kind, e.g. the "type" of a checkbox.

#### Inherited from

[`IMediaElement`](IMediaElement.md).[`setAttribute`](IMediaElement.md#setattribute)
