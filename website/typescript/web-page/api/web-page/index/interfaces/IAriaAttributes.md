[@solidora/web-page](../../index.md) / [index](../index.md) / IAriaAttributes

# Interface: IAriaAttributes

What an element says to assistive tools, such as screen readers. When the element doesn't have the
attribute, or has a wrong value, a boolean is `false`, a text is empty, and the rest is
`undefined`. Setting `undefined` removes any of them. A boolean that is set to `false` is written:
for `expanded`, "closed" isn't the same as "nothing to open".

## Properties

### autoComplete

> **autoComplete**: `"list"` \| `"none"` \| `"inline"` \| `"both"` \| `undefined`

How a field suggests the end of what the user writes, e.g. `"list"`.

***

### colCount

> **colCount**: `number` \| `undefined`

How many columns the whole table has.

***

### colIndex

> **colIndex**: `number` \| `undefined`

Its column in the whole table.

***

### colSpan

> **colSpan**: `number` \| `undefined`

How many columns it takes.

***

### level

> **level**: `number` \| `undefined`

Its level, e.g. of a title.

***

### live

> **live**: `"off"` \| `"assertive"` \| `"polite"` \| `undefined`

How soon its changes are read, e.g. `"polite"`.

***

### orientation

> **orientation**: `"horizontal"` \| `"vertical"` \| `undefined`

`"horizontal"` or `"vertical"`.

***

### posInSet

> **posInSet**: `number` \| `undefined`

Its place in the whole list.

***

### relevant

> **relevant**: `"text"` \| `"all"` \| `"additions"` \| `"removals"` \| `"additions text"` \| `undefined`

Which of its changes are read, e.g. `"additions"`.

***

### role

> **role**: `"article"` \| `"blockquote"` \| `"caption"` \| `"code"` \| `"dialog"` \| `"figure"` \| `"form"` \| `"img"` \| `"main"` \| `"mark"` \| `"menu"` \| `"meter"` \| `"search"` \| `"strong"` \| `"table"` \| `"time"` \| `"button"` \| `"checkbox"` \| `"option"` \| `"radio"` \| `"list"` \| `"grid"` \| `"none"` \| `"alert"` \| `"alertdialog"` \| `"application"` \| `"banner"` \| `"cell"` \| `"columnheader"` \| `"combobox"` \| `"complementary"` \| `"contentinfo"` \| `"definition"` \| `"deletion"` \| `"directory"` \| `"document"` \| `"emphasis"` \| `"feed"` \| `"generic"` \| `"gridcell"` \| `"group"` \| `"heading"` \| `"insertion"` \| `"link"` \| `"listbox"` \| `"listitem"` \| `"log"` \| `"marquee"` \| `"math"` \| `"menubar"` \| `"menuitem"` \| `"menuitemcheckbox"` \| `"menuitemradio"` \| `"navigation"` \| `"note"` \| `"paragraph"` \| `"presentation"` \| `"progressbar"` \| `"radiogroup"` \| `"region"` \| `"row"` \| `"rowgroup"` \| `"rowheader"` \| `"scrollbar"` \| `"searchbox"` \| `"separator"` \| `"slider"` \| `"spinbutton"` \| `"status"` \| `"subscript"` \| `"superscript"` \| `"switch"` \| `"tab"` \| `"tablist"` \| `"tabpanel"` \| `"term"` \| `"textbox"` \| `"timer"` \| `"toolbar"` \| `"tooltip"` \| `"tree"` \| `"treegrid"` \| `"treeitem"` \| `"doc-abstract"` \| `"doc-acknowledgments"` \| `"doc-afterword"` \| `"doc-appendix"` \| `"doc-backlink"` \| `"doc-biblioentry"` \| `"doc-bibliography"` \| `"doc-biblioref"` \| `"doc-chapter"` \| `"doc-colophon"` \| `"doc-conclusion"` \| `"doc-cover"` \| `"doc-credit"` \| `"doc-credits"` \| `"doc-dedication"` \| `"doc-endnote"` \| `"doc-endnotes"` \| `"doc-epigraph"` \| `"doc-epilogue"` \| `"doc-errata"` \| `"doc-example"` \| `"doc-footnote"` \| `"doc-foreword"` \| `"doc-glossary"` \| `"doc-glossref"` \| `"doc-index"` \| `"doc-introduction"` \| `"doc-noteref"` \| `"doc-notice"` \| `"doc-pagebreak"` \| `"doc-pagefooter"` \| `"doc-pageheader"` \| `"doc-pagelist"` \| `"doc-part"` \| `"doc-preface"` \| `"doc-prologue"` \| `"doc-pullquote"` \| `"doc-qna"` \| `"doc-subtitle"` \| `"doc-tip"` \| `"doc-toc"` \| `"graphics-document"` \| `"graphics-object"` \| `"graphics-symbol"` \| `undefined`

What it is for assistive tools, e.g. `"menu"`, when its kind doesn't say it. This is the
attribute "role".

***

### rowCount

> **rowCount**: `number` \| `undefined`

How many rows the whole table has.

***

### rowIndex

> **rowIndex**: `number` \| `undefined`

Its row in the whole table.

***

### rowSpan

> **rowSpan**: `number` \| `undefined`

How many rows it takes.

***

### setSize

> **setSize**: `number` \| `undefined`

How many items the whole list has.

***

### sort

> **sort**: `"none"` \| `"ascending"` \| `"descending"` \| `"other"` \| `undefined`

How it is sorted, e.g. `"ascending"`.

***

### valueMax

> **valueMax**: `number` \| `undefined`

The highest value.

***

### valueMin

> **valueMin**: `number` \| `undefined`

The lowest value.

***

### valueNow

> **valueNow**: `number` \| `undefined`

Its value.

## Accessors

### activeDescendant

#### Get Signature

> **get** **activeDescendant**(): `string`

The id of the element inside that is the current one, while this one keeps the focus.

##### Returns

`string`

#### Set Signature

> **set** **activeDescendant**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

### atomic

#### Get Signature

> **get** **atomic**(): `boolean`

Whether a change is read with all that is around it.

##### Returns

`boolean`

#### Set Signature

> **set** **atomic**(`value`): `void`

##### Parameters

###### value

`boolean` \| `undefined`

##### Returns

`void`

***

### brailleLabel

#### Get Signature

> **get** **brailleLabel**(): `string`

Its name, in braille.

##### Returns

`string`

#### Set Signature

> **set** **brailleLabel**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

### brailleRoleDescription

#### Get Signature

> **get** **brailleRoleDescription**(): `string`

What it is, in braille.

##### Returns

`string`

#### Set Signature

> **set** **brailleRoleDescription**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

### busy

#### Get Signature

> **get** **busy**(): `boolean`

Whether it is still changing.

##### Returns

`boolean`

#### Set Signature

> **set** **busy**(`value`): `void`

##### Parameters

###### value

`boolean` \| `undefined`

##### Returns

`void`

***

### checked

#### Get Signature

> **get** **checked**(): `boolean` \| `"mixed"`

Whether it is checked. `"mixed"` is for a part of what it stands for.

##### Returns

`boolean` \| `"mixed"`

#### Set Signature

> **set** **checked**(`value`): `void`

##### Parameters

###### value

`boolean` \| `"mixed"` \| `undefined`

##### Returns

`void`

***

### colIndexText

#### Get Signature

> **get** **colIndexText**(): `string`

Its column, as a text.

##### Returns

`string`

#### Set Signature

> **set** **colIndexText**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

### controls

#### Get Signature

> **get** **controls**(): `string`

The ids of what it acts on, with a space between them.

##### Returns

`string`

#### Set Signature

> **set** **controls**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

### current

#### Get Signature

> **get** **current**(): `boolean` \| `"time"` \| `"date"` \| `"step"` \| `"page"` \| `"location"`

Whether it is the current one, e.g. `"page"` for a link.

##### Returns

`boolean` \| `"time"` \| `"date"` \| `"step"` \| `"page"` \| `"location"`

#### Set Signature

> **set** **current**(`value`): `void`

##### Parameters

###### value

`boolean` \| `"time"` \| `"date"` \| `"step"` \| `"page"` \| `"location"` \| `undefined`

##### Returns

`void`

***

### describedBy

#### Get Signature

> **get** **describedBy**(): `string`

The ids of what describes it.

##### Returns

`string`

#### Set Signature

> **set** **describedBy**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

### description

#### Get Signature

> **get** **description**(): `string`

What describes it.

##### Returns

`string`

#### Set Signature

> **set** **description**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

### details

#### Get Signature

> **get** **details**(): `string`

The ids of what says more about it.

##### Returns

`string`

#### Set Signature

> **set** **details**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

### disabled

#### Get Signature

> **get** **disabled**(): `boolean`

Whether the user can't use it. Unlike `disabled`, it doesn't prevent anything.

##### Returns

`boolean`

#### Set Signature

> **set** **disabled**(`value`): `void`

##### Parameters

###### value

`boolean` \| `undefined`

##### Returns

`void`

***

### errorMessage

#### Get Signature

> **get** **errorMessage**(): `string`

The ids of what says why its value is wrong.

##### Returns

`string`

#### Set Signature

> **set** **errorMessage**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

### expanded

#### Get Signature

> **get** **expanded**(): `boolean`

Whether what it opens is open.

##### Returns

`boolean`

#### Set Signature

> **set** **expanded**(`value`): `void`

##### Parameters

###### value

`boolean` \| `undefined`

##### Returns

`void`

***

### flowTo

#### Get Signature

> **get** **flowTo**(): `string`

The ids of what to read next.

##### Returns

`string`

#### Set Signature

> **set** **flowTo**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

### hasPopup

#### Get Signature

> **get** **hasPopup**(): `boolean` \| `"dialog"` \| `"menu"` \| `"grid"` \| `"listbox"` \| `"tree"`

What it opens, e.g. `"menu"`. `true` is a menu too.

##### Returns

`boolean` \| `"dialog"` \| `"menu"` \| `"grid"` \| `"listbox"` \| `"tree"`

#### Set Signature

> **set** **hasPopup**(`value`): `void`

##### Parameters

###### value

`boolean` \| `"dialog"` \| `"menu"` \| `"grid"` \| `"listbox"` \| `"tree"` \| `undefined`

##### Returns

`void`

***

### hidden

#### Get Signature

> **get** **hidden**(): `boolean`

Whether assistive tools ignore it.

##### Returns

`boolean`

#### Set Signature

> **set** **hidden**(`value`): `void`

##### Parameters

###### value

`boolean` \| `undefined`

##### Returns

`void`

***

### invalid

#### Get Signature

> **get** **invalid**(): `boolean` \| `"grammar"` \| `"spelling"`

Whether its value is wrong, or how, e.g. `"spelling"`.

##### Returns

`boolean` \| `"grammar"` \| `"spelling"`

#### Set Signature

> **set** **invalid**(`value`): `void`

##### Parameters

###### value

`boolean` \| `"grammar"` \| `"spelling"` \| `undefined`

##### Returns

`void`

***

### keyShortcuts

#### Get Signature

> **get** **keyShortcuts**(): `string`

The shortcuts to it, e.g. `"Control+S"`.

##### Returns

`string`

#### Set Signature

> **set** **keyShortcuts**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

### label

#### Get Signature

> **get** **label**(): `string`

Its name, when no text on the page gives it.

##### Returns

`string`

#### Set Signature

> **set** **label**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

### labelledBy

#### Get Signature

> **get** **labelledBy**(): `string`

The ids of what gives its name.

##### Returns

`string`

#### Set Signature

> **set** **labelledBy**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

### modal

#### Get Signature

> **get** **modal**(): `boolean`

Whether the user can only use it while it is open.

##### Returns

`boolean`

#### Set Signature

> **set** **modal**(`value`): `void`

##### Parameters

###### value

`boolean` \| `undefined`

##### Returns

`void`

***

### multiLine

#### Get Signature

> **get** **multiLine**(): `boolean`

Whether it takes several lines.

##### Returns

`boolean`

#### Set Signature

> **set** **multiLine**(`value`): `void`

##### Parameters

###### value

`boolean` \| `undefined`

##### Returns

`void`

***

### multiSelectable

#### Get Signature

> **get** **multiSelectable**(): `boolean`

Whether several of its items can be selected.

##### Returns

`boolean`

#### Set Signature

> **set** **multiSelectable**(`value`): `void`

##### Parameters

###### value

`boolean` \| `undefined`

##### Returns

`void`

***

### owns

#### Get Signature

> **get** **owns**(): `string`

The ids of what it contains for assistive tools, but not on the page.

##### Returns

`string`

#### Set Signature

> **set** **owns**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

### placeholder

#### Get Signature

> **get** **placeholder**(): `string`

An example of what to write in it.

##### Returns

`string`

#### Set Signature

> **set** **placeholder**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

### pressed

#### Get Signature

> **get** **pressed**(): `boolean` \| `"mixed"`

Whether it is pressed. `"mixed"` is for a part of what it stands for.

##### Returns

`boolean` \| `"mixed"`

#### Set Signature

> **set** **pressed**(`value`): `void`

##### Parameters

###### value

`boolean` \| `"mixed"` \| `undefined`

##### Returns

`void`

***

### readOnly

#### Get Signature

> **get** **readOnly**(): `boolean`

Whether the user can't change its value.

##### Returns

`boolean`

#### Set Signature

> **set** **readOnly**(`value`): `void`

##### Parameters

###### value

`boolean` \| `undefined`

##### Returns

`void`

***

### required

#### Get Signature

> **get** **required**(): `boolean`

Whether it needs a value.

##### Returns

`boolean`

#### Set Signature

> **set** **required**(`value`): `void`

##### Parameters

###### value

`boolean` \| `undefined`

##### Returns

`void`

***

### roleDescription

#### Get Signature

> **get** **roleDescription**(): `string`

What it is, in words.

##### Returns

`string`

#### Set Signature

> **set** **roleDescription**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

### rowIndexText

#### Get Signature

> **get** **rowIndexText**(): `string`

Its row, as a text.

##### Returns

`string`

#### Set Signature

> **set** **rowIndexText**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

### selected

#### Get Signature

> **get** **selected**(): `boolean`

Whether it is selected.

##### Returns

`boolean`

#### Set Signature

> **set** **selected**(`value`): `void`

##### Parameters

###### value

`boolean` \| `undefined`

##### Returns

`void`

***

### valueText

#### Get Signature

> **get** **valueText**(): `string`

Its value, as a text.

##### Returns

`string`

#### Set Signature

> **set** **valueText**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`
