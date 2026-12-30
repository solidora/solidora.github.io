[@solidora/web-page](../../index.md) / [index](../index.md) / IAriaAttributes

# Interface: IAriaAttributes

What an element says to assistive tools, such as screen readers. When the element doesn't have the
attribute, or has a wrong value, a boolean is `false`, a text is empty, and the rest is
`undefined`. Setting `undefined` removes it. A boolean that is set to `false` is written: for
`ariaExpanded`, "closed" isn't the same as "nothing to open", which `getAttribute` can tell.

## Extended by

- [`IElement`](IElement.md)

## Properties

### ariaAtomic

> **ariaAtomic**: `boolean`

Whether a change is read with all that is around it.

***

### ariaAutoComplete

> **ariaAutoComplete**: `"none"` \| `"list"` \| `"inline"` \| `"both"` \| `undefined`

How a field suggests the end of what the user writes, e.g. `"list"`.

***

### ariaBrailleLabel

> **ariaBrailleLabel**: `string`

Its name, in braille.

***

### ariaBrailleRoleDescription

> **ariaBrailleRoleDescription**: `string`

What it is, in braille.

***

### ariaBusy

> **ariaBusy**: `boolean`

Whether it is still changing.

***

### ariaChecked

> **ariaChecked**: `boolean` \| `"mixed"`

Whether it is checked. `"mixed"` is for a part of what it stands for.

***

### ariaColCount

> **ariaColCount**: `number` \| `undefined`

How many columns the whole table has.

***

### ariaColIndex

> **ariaColIndex**: `number` \| `undefined`

Its column in the whole table.

***

### ariaColIndexText

> **ariaColIndexText**: `string`

Its column, as a text.

***

### ariaColSpan

> **ariaColSpan**: `number` \| `undefined`

How many columns it takes.

***

### ariaCurrent

> **ariaCurrent**: `boolean` \| `"time"` \| `"date"` \| `"step"` \| `"page"` \| `"location"`

Whether it is the current one, e.g. `"page"` for a link.

***

### ariaDescription

> **ariaDescription**: `string`

What describes it.

***

### ariaDisabled

> **ariaDisabled**: `boolean`

Whether the user can't use it. Unlike `disabled`, it doesn't prevent anything.

***

### ariaExpanded

> **ariaExpanded**: `boolean`

Whether what it opens is open.

***

### ariaHasPopup

> **ariaHasPopup**: `boolean` \| `"dialog"` \| `"menu"` \| `"grid"` \| `"listbox"` \| `"tree"`

What it opens, e.g. `"menu"`. `true` is a menu too.

***

### ariaHidden

> **ariaHidden**: `boolean`

Whether assistive tools ignore it.

***

### ariaInvalid

> **ariaInvalid**: `boolean` \| `"grammar"` \| `"spelling"`

Whether its value is wrong, or how, e.g. `"spelling"`.

***

### ariaKeyShortcuts

> **ariaKeyShortcuts**: `string`

The shortcuts to it, e.g. `"Control+S"`.

***

### ariaLabel

> **ariaLabel**: `string`

Its name, when no text on the page gives it.

***

### ariaLevel

> **ariaLevel**: `number` \| `undefined`

Its level, e.g. of a title.

***

### ariaLive

> **ariaLive**: `"assertive"` \| `"polite"` \| `"off"` \| `undefined`

How soon its changes are read, e.g. `"polite"`.

***

### ariaModal

> **ariaModal**: `boolean`

Whether the user can only use it while it is open.

***

### ariaMultiLine

> **ariaMultiLine**: `boolean`

Whether it takes several lines.

***

### ariaMultiSelectable

> **ariaMultiSelectable**: `boolean`

Whether several of its items can be selected.

***

### ariaOrientation

> **ariaOrientation**: `"horizontal"` \| `"vertical"` \| `undefined`

`"horizontal"` or `"vertical"`.

***

### ariaPlaceholder

> **ariaPlaceholder**: `string`

An example of what to write in it.

***

### ariaPosInSet

> **ariaPosInSet**: `number` \| `undefined`

Its place in the whole list.

***

### ariaPressed

> **ariaPressed**: `boolean` \| `"mixed"`

Whether it is pressed. `"mixed"` is for a part of what it stands for.

***

### ariaReadOnly

> **ariaReadOnly**: `boolean`

Whether the user can't change its value.

***

### ariaRelevant

> **ariaRelevant**: `"text"` \| `"additions"` \| `"removals"` \| `"all"` \| `"additions text"` \| `undefined`

Which of its changes are read, e.g. `"additions"`. For others together, use `setAttribute`.

***

### ariaRequired

> **ariaRequired**: `boolean`

Whether it needs a value.

***

### ariaRoleDescription

> **ariaRoleDescription**: `string`

What it is, in words.

***

### ariaRowCount

> **ariaRowCount**: `number` \| `undefined`

How many rows the whole table has.

***

### ariaRowIndex

> **ariaRowIndex**: `number` \| `undefined`

Its row in the whole table.

***

### ariaRowIndexText

> **ariaRowIndexText**: `string`

Its row, as a text.

***

### ariaRowSpan

> **ariaRowSpan**: `number` \| `undefined`

How many rows it takes.

***

### ariaSelected

> **ariaSelected**: `boolean`

Whether it is selected.

***

### ariaSetSize

> **ariaSetSize**: `number` \| `undefined`

How many items the whole list has.

***

### ariaSort

> **ariaSort**: `"none"` \| `"ascending"` \| `"descending"` \| `"other"` \| `undefined`

How it is sorted, e.g. `"ascending"`.

***

### ariaValueMax

> **ariaValueMax**: `number` \| `undefined`

The highest value.

***

### ariaValueMin

> **ariaValueMin**: `number` \| `undefined`

The lowest value.

***

### ariaValueNow

> **ariaValueNow**: `number` \| `undefined`

Its value.

***

### ariaValueText

> **ariaValueText**: `string`

Its value, as a text.

***

### role

> **role**: `"article"` \| `"blockquote"` \| `"caption"` \| `"code"` \| `"dialog"` \| `"figure"` \| `"form"` \| `"img"` \| `"main"` \| `"mark"` \| `"menu"` \| `"meter"` \| `"search"` \| `"strong"` \| `"table"` \| `"time"` \| `"button"` \| `"checkbox"` \| `"option"` \| `"radio"` \| `"none"` \| `"alert"` \| `"alertdialog"` \| `"application"` \| `"banner"` \| `"cell"` \| `"columnheader"` \| `"combobox"` \| `"complementary"` \| `"contentinfo"` \| `"definition"` \| `"deletion"` \| `"directory"` \| `"document"` \| `"emphasis"` \| `"feed"` \| `"generic"` \| `"grid"` \| `"gridcell"` \| `"group"` \| `"heading"` \| `"insertion"` \| `"link"` \| `"list"` \| `"listbox"` \| `"listitem"` \| `"log"` \| `"marquee"` \| `"math"` \| `"menubar"` \| `"menuitem"` \| `"menuitemcheckbox"` \| `"menuitemradio"` \| `"navigation"` \| `"note"` \| `"paragraph"` \| `"presentation"` \| `"progressbar"` \| `"radiogroup"` \| `"region"` \| `"row"` \| `"rowgroup"` \| `"rowheader"` \| `"scrollbar"` \| `"searchbox"` \| `"separator"` \| `"slider"` \| `"spinbutton"` \| `"status"` \| `"subscript"` \| `"superscript"` \| `"switch"` \| `"tab"` \| `"tablist"` \| `"tabpanel"` \| `"term"` \| `"textbox"` \| `"timer"` \| `"toolbar"` \| `"tooltip"` \| `"tree"` \| `"treegrid"` \| `"treeitem"` \| `"doc-abstract"` \| `"doc-acknowledgments"` \| `"doc-afterword"` \| `"doc-appendix"` \| `"doc-backlink"` \| `"doc-biblioentry"` \| `"doc-bibliography"` \| `"doc-biblioref"` \| `"doc-chapter"` \| `"doc-colophon"` \| `"doc-conclusion"` \| `"doc-cover"` \| `"doc-credit"` \| `"doc-credits"` \| `"doc-dedication"` \| `"doc-endnote"` \| `"doc-endnotes"` \| `"doc-epigraph"` \| `"doc-epilogue"` \| `"doc-errata"` \| `"doc-example"` \| `"doc-footnote"` \| `"doc-foreword"` \| `"doc-glossary"` \| `"doc-glossref"` \| `"doc-index"` \| `"doc-introduction"` \| `"doc-noteref"` \| `"doc-notice"` \| `"doc-pagebreak"` \| `"doc-pagefooter"` \| `"doc-pageheader"` \| `"doc-pagelist"` \| `"doc-part"` \| `"doc-preface"` \| `"doc-prologue"` \| `"doc-pullquote"` \| `"doc-qna"` \| `"doc-subtitle"` \| `"doc-tip"` \| `"doc-toc"` \| `"graphics-document"` \| `"graphics-object"` \| `"graphics-symbol"` \| `undefined`

What it is for assistive tools, e.g. `"menu"`, when its kind doesn't say it.
For several, use `setAttribute`.
