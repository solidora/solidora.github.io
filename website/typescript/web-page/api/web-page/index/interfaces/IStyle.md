[@solidora/web-page](../../index.md) / [index](../index.md) / IStyle

# Interface: IStyle

The styles of an element itself, by their name in CSS, e.g.
`style.set({ "background-color": "red", "--size": "2px" })`. Those of the style sheets are not
here. A browser ignores a wrong value.

## Extends

- `INamedValues`\<[`CssName`](../type-aliases/CssName.md), `{ readonly [N in CssName]?: string }`\>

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

[`CssName`](../type-aliases/CssName.md)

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

##### -webkit-box-orient?

> `optional` **-webkit-box-orient?**: `string`

##### -webkit-line-clamp?

> `optional` **-webkit-line-clamp?**: `string`

##### -webkit-text-fill-color?

> `optional` **-webkit-text-fill-color?**: `string`

##### -webkit-text-stroke?

> `optional` **-webkit-text-stroke?**: `string`

##### -webkit-text-stroke-color?

> `optional` **-webkit-text-stroke-color?**: `string`

##### -webkit-text-stroke-width?

> `optional` **-webkit-text-stroke-width?**: `string`

##### -webkit-user-select?

> `optional` **-webkit-user-select?**: `string`

##### accent-color?

> `optional` **accent-color?**: `string`

##### align-content?

> `optional` **align-content?**: `string`

##### align-items?

> `optional` **align-items?**: `string`

##### align-self?

> `optional` **align-self?**: `string`

##### alignment-baseline?

> `optional` **alignment-baseline?**: `string`

##### all?

> `optional` **all?**: `string`

##### anchor-name?

> `optional` **anchor-name?**: `string`

##### anchor-scope?

> `optional` **anchor-scope?**: `string`

##### animation?

> `optional` **animation?**: `string`

##### animation-composition?

> `optional` **animation-composition?**: `string`

##### animation-delay?

> `optional` **animation-delay?**: `string`

##### animation-direction?

> `optional` **animation-direction?**: `string`

##### animation-duration?

> `optional` **animation-duration?**: `string`

##### animation-fill-mode?

> `optional` **animation-fill-mode?**: `string`

##### animation-iteration-count?

> `optional` **animation-iteration-count?**: `string`

##### animation-name?

> `optional` **animation-name?**: `string`

##### animation-play-state?

> `optional` **animation-play-state?**: `string`

##### animation-range?

> `optional` **animation-range?**: `string`

##### animation-range-end?

> `optional` **animation-range-end?**: `string`

##### animation-range-start?

> `optional` **animation-range-start?**: `string`

##### animation-timeline?

> `optional` **animation-timeline?**: `string`

##### animation-timing-function?

> `optional` **animation-timing-function?**: `string`

##### appearance?

> `optional` **appearance?**: `string`

##### aspect-ratio?

> `optional` **aspect-ratio?**: `string`

##### backdrop-filter?

> `optional` **backdrop-filter?**: `string`

##### backface-visibility?

> `optional` **backface-visibility?**: `string`

##### background?

> `optional` **background?**: `string`

##### background-attachment?

> `optional` **background-attachment?**: `string`

##### background-blend-mode?

> `optional` **background-blend-mode?**: `string`

##### background-clip?

> `optional` **background-clip?**: `string`

##### background-color?

> `optional` **background-color?**: `string`

##### background-image?

> `optional` **background-image?**: `string`

##### background-origin?

> `optional` **background-origin?**: `string`

##### background-position?

> `optional` **background-position?**: `string`

##### background-position-x?

> `optional` **background-position-x?**: `string`

##### background-position-y?

> `optional` **background-position-y?**: `string`

##### background-repeat?

> `optional` **background-repeat?**: `string`

##### background-size?

> `optional` **background-size?**: `string`

##### baseline-shift?

> `optional` **baseline-shift?**: `string`

##### baseline-source?

> `optional` **baseline-source?**: `string`

##### block-size?

> `optional` **block-size?**: `string`

##### border?

> `optional` **border?**: `string`

##### border-block?

> `optional` **border-block?**: `string`

##### border-block-color?

> `optional` **border-block-color?**: `string`

##### border-block-end?

> `optional` **border-block-end?**: `string`

##### border-block-end-color?

> `optional` **border-block-end-color?**: `string`

##### border-block-end-style?

> `optional` **border-block-end-style?**: `string`

##### border-block-end-width?

> `optional` **border-block-end-width?**: `string`

##### border-block-start?

> `optional` **border-block-start?**: `string`

##### border-block-start-color?

> `optional` **border-block-start-color?**: `string`

##### border-block-start-style?

> `optional` **border-block-start-style?**: `string`

##### border-block-start-width?

> `optional` **border-block-start-width?**: `string`

##### border-block-style?

> `optional` **border-block-style?**: `string`

##### border-block-width?

> `optional` **border-block-width?**: `string`

##### border-bottom?

> `optional` **border-bottom?**: `string`

##### border-bottom-color?

> `optional` **border-bottom-color?**: `string`

##### border-bottom-left-radius?

> `optional` **border-bottom-left-radius?**: `string`

##### border-bottom-right-radius?

> `optional` **border-bottom-right-radius?**: `string`

##### border-bottom-style?

> `optional` **border-bottom-style?**: `string`

##### border-bottom-width?

> `optional` **border-bottom-width?**: `string`

##### border-collapse?

> `optional` **border-collapse?**: `string`

##### border-color?

> `optional` **border-color?**: `string`

##### border-end-end-radius?

> `optional` **border-end-end-radius?**: `string`

##### border-end-start-radius?

> `optional` **border-end-start-radius?**: `string`

##### border-image?

> `optional` **border-image?**: `string`

##### border-image-outset?

> `optional` **border-image-outset?**: `string`

##### border-image-repeat?

> `optional` **border-image-repeat?**: `string`

##### border-image-slice?

> `optional` **border-image-slice?**: `string`

##### border-image-source?

> `optional` **border-image-source?**: `string`

##### border-image-width?

> `optional` **border-image-width?**: `string`

##### border-inline?

> `optional` **border-inline?**: `string`

##### border-inline-color?

> `optional` **border-inline-color?**: `string`

##### border-inline-end?

> `optional` **border-inline-end?**: `string`

##### border-inline-end-color?

> `optional` **border-inline-end-color?**: `string`

##### border-inline-end-style?

> `optional` **border-inline-end-style?**: `string`

##### border-inline-end-width?

> `optional` **border-inline-end-width?**: `string`

##### border-inline-start?

> `optional` **border-inline-start?**: `string`

##### border-inline-start-color?

> `optional` **border-inline-start-color?**: `string`

##### border-inline-start-style?

> `optional` **border-inline-start-style?**: `string`

##### border-inline-start-width?

> `optional` **border-inline-start-width?**: `string`

##### border-inline-style?

> `optional` **border-inline-style?**: `string`

##### border-inline-width?

> `optional` **border-inline-width?**: `string`

##### border-left?

> `optional` **border-left?**: `string`

##### border-left-color?

> `optional` **border-left-color?**: `string`

##### border-left-style?

> `optional` **border-left-style?**: `string`

##### border-left-width?

> `optional` **border-left-width?**: `string`

##### border-radius?

> `optional` **border-radius?**: `string`

##### border-right?

> `optional` **border-right?**: `string`

##### border-right-color?

> `optional` **border-right-color?**: `string`

##### border-right-style?

> `optional` **border-right-style?**: `string`

##### border-right-width?

> `optional` **border-right-width?**: `string`

##### border-spacing?

> `optional` **border-spacing?**: `string`

##### border-start-end-radius?

> `optional` **border-start-end-radius?**: `string`

##### border-start-start-radius?

> `optional` **border-start-start-radius?**: `string`

##### border-style?

> `optional` **border-style?**: `string`

##### border-top?

> `optional` **border-top?**: `string`

##### border-top-color?

> `optional` **border-top-color?**: `string`

##### border-top-left-radius?

> `optional` **border-top-left-radius?**: `string`

##### border-top-right-radius?

> `optional` **border-top-right-radius?**: `string`

##### border-top-style?

> `optional` **border-top-style?**: `string`

##### border-top-width?

> `optional` **border-top-width?**: `string`

##### border-width?

> `optional` **border-width?**: `string`

##### bottom?

> `optional` **bottom?**: `string`

##### box-decoration-break?

> `optional` **box-decoration-break?**: `string`

##### box-shadow?

> `optional` **box-shadow?**: `string`

##### box-sizing?

> `optional` **box-sizing?**: `string`

##### break-after?

> `optional` **break-after?**: `string`

##### break-before?

> `optional` **break-before?**: `string`

##### break-inside?

> `optional` **break-inside?**: `string`

##### caption-side?

> `optional` **caption-side?**: `string`

##### caret-color?

> `optional` **caret-color?**: `string`

##### clear?

> `optional` **clear?**: `string`

##### clip?

> `optional` **clip?**: `string`

##### clip-path?

> `optional` **clip-path?**: `string`

##### clip-rule?

> `optional` **clip-rule?**: `string`

##### color?

> `optional` **color?**: `string`

##### color-interpolation?

> `optional` **color-interpolation?**: `string`

##### color-interpolation-filters?

> `optional` **color-interpolation-filters?**: `string`

##### color-scheme?

> `optional` **color-scheme?**: `string`

##### column-count?

> `optional` **column-count?**: `string`

##### column-fill?

> `optional` **column-fill?**: `string`

##### column-gap?

> `optional` **column-gap?**: `string`

##### column-rule?

> `optional` **column-rule?**: `string`

##### column-rule-color?

> `optional` **column-rule-color?**: `string`

##### column-rule-style?

> `optional` **column-rule-style?**: `string`

##### column-rule-width?

> `optional` **column-rule-width?**: `string`

##### column-span?

> `optional` **column-span?**: `string`

##### column-width?

> `optional` **column-width?**: `string`

##### columns?

> `optional` **columns?**: `string`

##### contain?

> `optional` **contain?**: `string`

##### contain-intrinsic-block-size?

> `optional` **contain-intrinsic-block-size?**: `string`

##### contain-intrinsic-height?

> `optional` **contain-intrinsic-height?**: `string`

##### contain-intrinsic-inline-size?

> `optional` **contain-intrinsic-inline-size?**: `string`

##### contain-intrinsic-size?

> `optional` **contain-intrinsic-size?**: `string`

##### contain-intrinsic-width?

> `optional` **contain-intrinsic-width?**: `string`

##### container?

> `optional` **container?**: `string`

##### container-name?

> `optional` **container-name?**: `string`

##### container-type?

> `optional` **container-type?**: `string`

##### content?

> `optional` **content?**: `string`

##### content-visibility?

> `optional` **content-visibility?**: `string`

##### counter-increment?

> `optional` **counter-increment?**: `string`

##### counter-reset?

> `optional` **counter-reset?**: `string`

##### counter-set?

> `optional` **counter-set?**: `string`

##### cursor?

> `optional` **cursor?**: `string`

##### cx?

> `optional` **cx?**: `string`

##### cy?

> `optional` **cy?**: `string`

##### d?

> `optional` **d?**: `string`

##### direction?

> `optional` **direction?**: `string`

##### display?

> `optional` **display?**: `string`

##### dominant-baseline?

> `optional` **dominant-baseline?**: `string`

##### dynamic-range-limit?

> `optional` **dynamic-range-limit?**: `string`

##### empty-cells?

> `optional` **empty-cells?**: `string`

##### field-sizing?

> `optional` **field-sizing?**: `string`

##### fill?

> `optional` **fill?**: `string`

##### fill-opacity?

> `optional` **fill-opacity?**: `string`

##### fill-rule?

> `optional` **fill-rule?**: `string`

##### filter?

> `optional` **filter?**: `string`

##### flex?

> `optional` **flex?**: `string`

##### flex-basis?

> `optional` **flex-basis?**: `string`

##### flex-direction?

> `optional` **flex-direction?**: `string`

##### flex-flow?

> `optional` **flex-flow?**: `string`

##### flex-grow?

> `optional` **flex-grow?**: `string`

##### flex-shrink?

> `optional` **flex-shrink?**: `string`

##### flex-wrap?

> `optional` **flex-wrap?**: `string`

##### float?

> `optional` **float?**: `string`

##### flood-color?

> `optional` **flood-color?**: `string`

##### flood-opacity?

> `optional` **flood-opacity?**: `string`

##### font?

> `optional` **font?**: `string`

##### font-family?

> `optional` **font-family?**: `string`

##### font-feature-settings?

> `optional` **font-feature-settings?**: `string`

##### font-kerning?

> `optional` **font-kerning?**: `string`

##### font-optical-sizing?

> `optional` **font-optical-sizing?**: `string`

##### font-palette?

> `optional` **font-palette?**: `string`

##### font-size?

> `optional` **font-size?**: `string`

##### font-size-adjust?

> `optional` **font-size-adjust?**: `string`

##### font-stretch?

> `optional` **font-stretch?**: `string`

##### font-style?

> `optional` **font-style?**: `string`

##### font-synthesis?

> `optional` **font-synthesis?**: `string`

##### font-synthesis-position?

> `optional` **font-synthesis-position?**: `string`

##### font-synthesis-small-caps?

> `optional` **font-synthesis-small-caps?**: `string`

##### font-synthesis-style?

> `optional` **font-synthesis-style?**: `string`

##### font-synthesis-weight?

> `optional` **font-synthesis-weight?**: `string`

##### font-variant?

> `optional` **font-variant?**: `string`

##### font-variant-alternates?

> `optional` **font-variant-alternates?**: `string`

##### font-variant-caps?

> `optional` **font-variant-caps?**: `string`

##### font-variant-east-asian?

> `optional` **font-variant-east-asian?**: `string`

##### font-variant-emoji?

> `optional` **font-variant-emoji?**: `string`

##### font-variant-ligatures?

> `optional` **font-variant-ligatures?**: `string`

##### font-variant-numeric?

> `optional` **font-variant-numeric?**: `string`

##### font-variant-position?

> `optional` **font-variant-position?**: `string`

##### font-variation-settings?

> `optional` **font-variation-settings?**: `string`

##### font-weight?

> `optional` **font-weight?**: `string`

##### forced-color-adjust?

> `optional` **forced-color-adjust?**: `string`

##### gap?

> `optional` **gap?**: `string`

##### grid?

> `optional` **grid?**: `string`

##### grid-area?

> `optional` **grid-area?**: `string`

##### grid-auto-columns?

> `optional` **grid-auto-columns?**: `string`

##### grid-auto-flow?

> `optional` **grid-auto-flow?**: `string`

##### grid-auto-rows?

> `optional` **grid-auto-rows?**: `string`

##### grid-column?

> `optional` **grid-column?**: `string`

##### grid-column-end?

> `optional` **grid-column-end?**: `string`

##### grid-column-gap?

> `optional` **grid-column-gap?**: `string`

##### grid-column-start?

> `optional` **grid-column-start?**: `string`

##### grid-gap?

> `optional` **grid-gap?**: `string`

##### grid-row?

> `optional` **grid-row?**: `string`

##### grid-row-end?

> `optional` **grid-row-end?**: `string`

##### grid-row-gap?

> `optional` **grid-row-gap?**: `string`

##### grid-row-start?

> `optional` **grid-row-start?**: `string`

##### grid-template?

> `optional` **grid-template?**: `string`

##### grid-template-areas?

> `optional` **grid-template-areas?**: `string`

##### grid-template-columns?

> `optional` **grid-template-columns?**: `string`

##### grid-template-rows?

> `optional` **grid-template-rows?**: `string`

##### height?

> `optional` **height?**: `string`

##### hyphenate-character?

> `optional` **hyphenate-character?**: `string`

##### hyphenate-limit-chars?

> `optional` **hyphenate-limit-chars?**: `string`

##### hyphens?

> `optional` **hyphens?**: `string`

##### image-orientation?

> `optional` **image-orientation?**: `string`

##### image-rendering?

> `optional` **image-rendering?**: `string`

##### initial-letter?

> `optional` **initial-letter?**: `string`

##### inline-size?

> `optional` **inline-size?**: `string`

##### inset?

> `optional` **inset?**: `string`

##### inset-block?

> `optional` **inset-block?**: `string`

##### inset-block-end?

> `optional` **inset-block-end?**: `string`

##### inset-block-start?

> `optional` **inset-block-start?**: `string`

##### inset-inline?

> `optional` **inset-inline?**: `string`

##### inset-inline-end?

> `optional` **inset-inline-end?**: `string`

##### inset-inline-start?

> `optional` **inset-inline-start?**: `string`

##### interactivity?

> `optional` **interactivity?**: `string`

##### interpolate-size?

> `optional` **interpolate-size?**: `string`

##### isolation?

> `optional` **isolation?**: `string`

##### justify-content?

> `optional` **justify-content?**: `string`

##### justify-items?

> `optional` **justify-items?**: `string`

##### justify-self?

> `optional` **justify-self?**: `string`

##### left?

> `optional` **left?**: `string`

##### letter-spacing?

> `optional` **letter-spacing?**: `string`

##### lighting-color?

> `optional` **lighting-color?**: `string`

##### line-break?

> `optional` **line-break?**: `string`

##### line-height?

> `optional` **line-height?**: `string`

##### list-style?

> `optional` **list-style?**: `string`

##### list-style-image?

> `optional` **list-style-image?**: `string`

##### list-style-position?

> `optional` **list-style-position?**: `string`

##### list-style-type?

> `optional` **list-style-type?**: `string`

##### margin?

> `optional` **margin?**: `string`

##### margin-block?

> `optional` **margin-block?**: `string`

##### margin-block-end?

> `optional` **margin-block-end?**: `string`

##### margin-block-start?

> `optional` **margin-block-start?**: `string`

##### margin-bottom?

> `optional` **margin-bottom?**: `string`

##### margin-inline?

> `optional` **margin-inline?**: `string`

##### margin-inline-end?

> `optional` **margin-inline-end?**: `string`

##### margin-inline-start?

> `optional` **margin-inline-start?**: `string`

##### margin-left?

> `optional` **margin-left?**: `string`

##### margin-right?

> `optional` **margin-right?**: `string`

##### margin-top?

> `optional` **margin-top?**: `string`

##### marker?

> `optional` **marker?**: `string`

##### marker-end?

> `optional` **marker-end?**: `string`

##### marker-mid?

> `optional` **marker-mid?**: `string`

##### marker-start?

> `optional` **marker-start?**: `string`

##### mask?

> `optional` **mask?**: `string`

##### mask-clip?

> `optional` **mask-clip?**: `string`

##### mask-composite?

> `optional` **mask-composite?**: `string`

##### mask-image?

> `optional` **mask-image?**: `string`

##### mask-mode?

> `optional` **mask-mode?**: `string`

##### mask-origin?

> `optional` **mask-origin?**: `string`

##### mask-position?

> `optional` **mask-position?**: `string`

##### mask-position-x?

> `optional` **mask-position-x?**: `string`

##### mask-position-y?

> `optional` **mask-position-y?**: `string`

##### mask-repeat?

> `optional` **mask-repeat?**: `string`

##### mask-size?

> `optional` **mask-size?**: `string`

##### mask-type?

> `optional` **mask-type?**: `string`

##### math-depth?

> `optional` **math-depth?**: `string`

##### math-shift?

> `optional` **math-shift?**: `string`

##### math-style?

> `optional` **math-style?**: `string`

##### max-block-size?

> `optional` **max-block-size?**: `string`

##### max-height?

> `optional` **max-height?**: `string`

##### max-inline-size?

> `optional` **max-inline-size?**: `string`

##### max-width?

> `optional` **max-width?**: `string`

##### min-block-size?

> `optional` **min-block-size?**: `string`

##### min-height?

> `optional` **min-height?**: `string`

##### min-inline-size?

> `optional` **min-inline-size?**: `string`

##### min-width?

> `optional` **min-width?**: `string`

##### mix-blend-mode?

> `optional` **mix-blend-mode?**: `string`

##### object-fit?

> `optional` **object-fit?**: `string`

##### object-position?

> `optional` **object-position?**: `string`

##### object-view-box?

> `optional` **object-view-box?**: `string`

##### offset?

> `optional` **offset?**: `string`

##### offset-anchor?

> `optional` **offset-anchor?**: `string`

##### offset-distance?

> `optional` **offset-distance?**: `string`

##### offset-path?

> `optional` **offset-path?**: `string`

##### offset-position?

> `optional` **offset-position?**: `string`

##### offset-rotate?

> `optional` **offset-rotate?**: `string`

##### opacity?

> `optional` **opacity?**: `string`

##### order?

> `optional` **order?**: `string`

##### orphans?

> `optional` **orphans?**: `string`

##### outline?

> `optional` **outline?**: `string`

##### outline-color?

> `optional` **outline-color?**: `string`

##### outline-offset?

> `optional` **outline-offset?**: `string`

##### outline-style?

> `optional` **outline-style?**: `string`

##### outline-width?

> `optional` **outline-width?**: `string`

##### overflow?

> `optional` **overflow?**: `string`

##### overflow-anchor?

> `optional` **overflow-anchor?**: `string`

##### overflow-block?

> `optional` **overflow-block?**: `string`

##### overflow-clip-margin?

> `optional` **overflow-clip-margin?**: `string`

##### overflow-inline?

> `optional` **overflow-inline?**: `string`

##### overflow-wrap?

> `optional` **overflow-wrap?**: `string`

##### overflow-x?

> `optional` **overflow-x?**: `string`

##### overflow-y?

> `optional` **overflow-y?**: `string`

##### overlay?

> `optional` **overlay?**: `string`

##### overscroll-behavior?

> `optional` **overscroll-behavior?**: `string`

##### overscroll-behavior-block?

> `optional` **overscroll-behavior-block?**: `string`

##### overscroll-behavior-inline?

> `optional` **overscroll-behavior-inline?**: `string`

##### overscroll-behavior-x?

> `optional` **overscroll-behavior-x?**: `string`

##### overscroll-behavior-y?

> `optional` **overscroll-behavior-y?**: `string`

##### padding?

> `optional` **padding?**: `string`

##### padding-block?

> `optional` **padding-block?**: `string`

##### padding-block-end?

> `optional` **padding-block-end?**: `string`

##### padding-block-start?

> `optional` **padding-block-start?**: `string`

##### padding-bottom?

> `optional` **padding-bottom?**: `string`

##### padding-inline?

> `optional` **padding-inline?**: `string`

##### padding-inline-end?

> `optional` **padding-inline-end?**: `string`

##### padding-inline-start?

> `optional` **padding-inline-start?**: `string`

##### padding-left?

> `optional` **padding-left?**: `string`

##### padding-right?

> `optional` **padding-right?**: `string`

##### padding-top?

> `optional` **padding-top?**: `string`

##### page?

> `optional` **page?**: `string`

##### page-break-after?

> `optional` **page-break-after?**: `string`

##### page-break-before?

> `optional` **page-break-before?**: `string`

##### page-break-inside?

> `optional` **page-break-inside?**: `string`

##### paint-order?

> `optional` **paint-order?**: `string`

##### perspective?

> `optional` **perspective?**: `string`

##### perspective-origin?

> `optional` **perspective-origin?**: `string`

##### place-content?

> `optional` **place-content?**: `string`

##### place-items?

> `optional` **place-items?**: `string`

##### place-self?

> `optional` **place-self?**: `string`

##### pointer-events?

> `optional` **pointer-events?**: `string`

##### position?

> `optional` **position?**: `string`

##### position-anchor?

> `optional` **position-anchor?**: `string`

##### position-area?

> `optional` **position-area?**: `string`

##### position-try?

> `optional` **position-try?**: `string`

##### position-try-fallbacks?

> `optional` **position-try-fallbacks?**: `string`

##### position-try-order?

> `optional` **position-try-order?**: `string`

##### position-visibility?

> `optional` **position-visibility?**: `string`

##### print-color-adjust?

> `optional` **print-color-adjust?**: `string`

##### quotes?

> `optional` **quotes?**: `string`

##### r?

> `optional` **r?**: `string`

##### reading-flow?

> `optional` **reading-flow?**: `string`

##### reading-order?

> `optional` **reading-order?**: `string`

##### resize?

> `optional` **resize?**: `string`

##### right?

> `optional` **right?**: `string`

##### rotate?

> `optional` **rotate?**: `string`

##### row-gap?

> `optional` **row-gap?**: `string`

##### ruby-align?

> `optional` **ruby-align?**: `string`

##### ruby-position?

> `optional` **ruby-position?**: `string`

##### rx?

> `optional` **rx?**: `string`

##### ry?

> `optional` **ry?**: `string`

##### scale?

> `optional` **scale?**: `string`

##### scroll-behavior?

> `optional` **scroll-behavior?**: `string`

##### scroll-initial-target?

> `optional` **scroll-initial-target?**: `string`

##### scroll-margin?

> `optional` **scroll-margin?**: `string`

##### scroll-margin-block?

> `optional` **scroll-margin-block?**: `string`

##### scroll-margin-block-end?

> `optional` **scroll-margin-block-end?**: `string`

##### scroll-margin-block-start?

> `optional` **scroll-margin-block-start?**: `string`

##### scroll-margin-bottom?

> `optional` **scroll-margin-bottom?**: `string`

##### scroll-margin-inline?

> `optional` **scroll-margin-inline?**: `string`

##### scroll-margin-inline-end?

> `optional` **scroll-margin-inline-end?**: `string`

##### scroll-margin-inline-start?

> `optional` **scroll-margin-inline-start?**: `string`

##### scroll-margin-left?

> `optional` **scroll-margin-left?**: `string`

##### scroll-margin-right?

> `optional` **scroll-margin-right?**: `string`

##### scroll-margin-top?

> `optional` **scroll-margin-top?**: `string`

##### scroll-marker-group?

> `optional` **scroll-marker-group?**: `string`

##### scroll-padding?

> `optional` **scroll-padding?**: `string`

##### scroll-padding-block?

> `optional` **scroll-padding-block?**: `string`

##### scroll-padding-block-end?

> `optional` **scroll-padding-block-end?**: `string`

##### scroll-padding-block-start?

> `optional` **scroll-padding-block-start?**: `string`

##### scroll-padding-bottom?

> `optional` **scroll-padding-bottom?**: `string`

##### scroll-padding-inline?

> `optional` **scroll-padding-inline?**: `string`

##### scroll-padding-inline-end?

> `optional` **scroll-padding-inline-end?**: `string`

##### scroll-padding-inline-start?

> `optional` **scroll-padding-inline-start?**: `string`

##### scroll-padding-left?

> `optional` **scroll-padding-left?**: `string`

##### scroll-padding-right?

> `optional` **scroll-padding-right?**: `string`

##### scroll-padding-top?

> `optional` **scroll-padding-top?**: `string`

##### scroll-snap-align?

> `optional` **scroll-snap-align?**: `string`

##### scroll-snap-stop?

> `optional` **scroll-snap-stop?**: `string`

##### scroll-snap-type?

> `optional` **scroll-snap-type?**: `string`

##### scroll-timeline?

> `optional` **scroll-timeline?**: `string`

##### scroll-timeline-axis?

> `optional` **scroll-timeline-axis?**: `string`

##### scroll-timeline-name?

> `optional` **scroll-timeline-name?**: `string`

##### scrollbar-color?

> `optional` **scrollbar-color?**: `string`

##### scrollbar-gutter?

> `optional` **scrollbar-gutter?**: `string`

##### scrollbar-width?

> `optional` **scrollbar-width?**: `string`

##### shape-image-threshold?

> `optional` **shape-image-threshold?**: `string`

##### shape-margin?

> `optional` **shape-margin?**: `string`

##### shape-outside?

> `optional` **shape-outside?**: `string`

##### shape-rendering?

> `optional` **shape-rendering?**: `string`

##### stop-color?

> `optional` **stop-color?**: `string`

##### stop-opacity?

> `optional` **stop-opacity?**: `string`

##### stroke?

> `optional` **stroke?**: `string`

##### stroke-dasharray?

> `optional` **stroke-dasharray?**: `string`

##### stroke-dashoffset?

> `optional` **stroke-dashoffset?**: `string`

##### stroke-linecap?

> `optional` **stroke-linecap?**: `string`

##### stroke-linejoin?

> `optional` **stroke-linejoin?**: `string`

##### stroke-miterlimit?

> `optional` **stroke-miterlimit?**: `string`

##### stroke-opacity?

> `optional` **stroke-opacity?**: `string`

##### stroke-width?

> `optional` **stroke-width?**: `string`

##### tab-size?

> `optional` **tab-size?**: `string`

##### table-layout?

> `optional` **table-layout?**: `string`

##### text-align?

> `optional` **text-align?**: `string`

##### text-align-last?

> `optional` **text-align-last?**: `string`

##### text-anchor?

> `optional` **text-anchor?**: `string`

##### text-box?

> `optional` **text-box?**: `string`

##### text-box-edge?

> `optional` **text-box-edge?**: `string`

##### text-box-trim?

> `optional` **text-box-trim?**: `string`

##### text-combine-upright?

> `optional` **text-combine-upright?**: `string`

##### text-decoration?

> `optional` **text-decoration?**: `string`

##### text-decoration-color?

> `optional` **text-decoration-color?**: `string`

##### text-decoration-line?

> `optional` **text-decoration-line?**: `string`

##### text-decoration-skip-ink?

> `optional` **text-decoration-skip-ink?**: `string`

##### text-decoration-style?

> `optional` **text-decoration-style?**: `string`

##### text-decoration-thickness?

> `optional` **text-decoration-thickness?**: `string`

##### text-emphasis?

> `optional` **text-emphasis?**: `string`

##### text-emphasis-color?

> `optional` **text-emphasis-color?**: `string`

##### text-emphasis-position?

> `optional` **text-emphasis-position?**: `string`

##### text-emphasis-style?

> `optional` **text-emphasis-style?**: `string`

##### text-indent?

> `optional` **text-indent?**: `string`

##### text-justify?

> `optional` **text-justify?**: `string`

##### text-orientation?

> `optional` **text-orientation?**: `string`

##### text-overflow?

> `optional` **text-overflow?**: `string`

##### text-rendering?

> `optional` **text-rendering?**: `string`

##### text-shadow?

> `optional` **text-shadow?**: `string`

##### text-size-adjust?

> `optional` **text-size-adjust?**: `string`

##### text-spacing-trim?

> `optional` **text-spacing-trim?**: `string`

##### text-transform?

> `optional` **text-transform?**: `string`

##### text-underline-offset?

> `optional` **text-underline-offset?**: `string`

##### text-underline-position?

> `optional` **text-underline-position?**: `string`

##### text-wrap?

> `optional` **text-wrap?**: `string`

##### text-wrap-mode?

> `optional` **text-wrap-mode?**: `string`

##### text-wrap-style?

> `optional` **text-wrap-style?**: `string`

##### timeline-scope?

> `optional` **timeline-scope?**: `string`

##### top?

> `optional` **top?**: `string`

##### touch-action?

> `optional` **touch-action?**: `string`

##### transform?

> `optional` **transform?**: `string`

##### transform-box?

> `optional` **transform-box?**: `string`

##### transform-origin?

> `optional` **transform-origin?**: `string`

##### transform-style?

> `optional` **transform-style?**: `string`

##### transition?

> `optional` **transition?**: `string`

##### transition-behavior?

> `optional` **transition-behavior?**: `string`

##### transition-delay?

> `optional` **transition-delay?**: `string`

##### transition-duration?

> `optional` **transition-duration?**: `string`

##### transition-property?

> `optional` **transition-property?**: `string`

##### transition-timing-function?

> `optional` **transition-timing-function?**: `string`

##### translate?

> `optional` **translate?**: `string`

##### unicode-bidi?

> `optional` **unicode-bidi?**: `string`

##### user-select?

> `optional` **user-select?**: `string`

##### vector-effect?

> `optional` **vector-effect?**: `string`

##### vertical-align?

> `optional` **vertical-align?**: `string`

##### view-timeline?

> `optional` **view-timeline?**: `string`

##### view-timeline-axis?

> `optional` **view-timeline-axis?**: `string`

##### view-timeline-inset?

> `optional` **view-timeline-inset?**: `string`

##### view-timeline-name?

> `optional` **view-timeline-name?**: `string`

##### view-transition-class?

> `optional` **view-transition-class?**: `string`

##### view-transition-name?

> `optional` **view-transition-name?**: `string`

##### visibility?

> `optional` **visibility?**: `string`

##### white-space?

> `optional` **white-space?**: `string`

##### white-space-collapse?

> `optional` **white-space-collapse?**: `string`

##### widows?

> `optional` **widows?**: `string`

##### width?

> `optional` **width?**: `string`

##### will-change?

> `optional` **will-change?**: `string`

##### word-break?

> `optional` **word-break?**: `string`

##### word-spacing?

> `optional` **word-spacing?**: `string`

##### word-wrap?

> `optional` **word-wrap?**: `string`

##### writing-mode?

> `optional` **writing-mode?**: `string`

##### x?

> `optional` **x?**: `string`

##### y?

> `optional` **y?**: `string`

##### z-index?

> `optional` **z-index?**: `string`

##### zoom?

> `optional` **zoom?**: `string`

#### Inherited from

`INamedValues.getAll`

***

### getOrNone

> `readonly` **getOrNone**: (`name`) => `string` \| `undefined`

The value with this name, or `undefined`.

#### Parameters

##### name

[`CssName`](../type-aliases/CssName.md)

#### Returns

`string` \| `undefined`

#### Inherited from

`INamedValues.getOrNone`

***

### has

> `readonly` **has**: (`name`) => `boolean`

#### Parameters

##### name

[`CssName`](../type-aliases/CssName.md)

#### Returns

`boolean`

#### Inherited from

`INamedValues.has`

***

### remove

> `readonly` **remove**: (...`names`) => `void`

#### Parameters

##### names

...readonly [`CssName`](../type-aliases/CssName.md)[]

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

###### -webkit-box-orient?

`string`

###### -webkit-line-clamp?

`string`

###### -webkit-text-fill-color?

`string`

###### -webkit-text-stroke?

`string`

###### -webkit-text-stroke-color?

`string`

###### -webkit-text-stroke-width?

`string`

###### -webkit-user-select?

`string`

###### accent-color?

`string`

###### align-content?

`string`

###### align-items?

`string`

###### align-self?

`string`

###### alignment-baseline?

`string`

###### all?

`string`

###### anchor-name?

`string`

###### anchor-scope?

`string`

###### animation?

`string`

###### animation-composition?

`string`

###### animation-delay?

`string`

###### animation-direction?

`string`

###### animation-duration?

`string`

###### animation-fill-mode?

`string`

###### animation-iteration-count?

`string`

###### animation-name?

`string`

###### animation-play-state?

`string`

###### animation-range?

`string`

###### animation-range-end?

`string`

###### animation-range-start?

`string`

###### animation-timeline?

`string`

###### animation-timing-function?

`string`

###### appearance?

`string`

###### aspect-ratio?

`string`

###### backdrop-filter?

`string`

###### backface-visibility?

`string`

###### background?

`string`

###### background-attachment?

`string`

###### background-blend-mode?

`string`

###### background-clip?

`string`

###### background-color?

`string`

###### background-image?

`string`

###### background-origin?

`string`

###### background-position?

`string`

###### background-position-x?

`string`

###### background-position-y?

`string`

###### background-repeat?

`string`

###### background-size?

`string`

###### baseline-shift?

`string`

###### baseline-source?

`string`

###### block-size?

`string`

###### border?

`string`

###### border-block?

`string`

###### border-block-color?

`string`

###### border-block-end?

`string`

###### border-block-end-color?

`string`

###### border-block-end-style?

`string`

###### border-block-end-width?

`string`

###### border-block-start?

`string`

###### border-block-start-color?

`string`

###### border-block-start-style?

`string`

###### border-block-start-width?

`string`

###### border-block-style?

`string`

###### border-block-width?

`string`

###### border-bottom?

`string`

###### border-bottom-color?

`string`

###### border-bottom-left-radius?

`string`

###### border-bottom-right-radius?

`string`

###### border-bottom-style?

`string`

###### border-bottom-width?

`string`

###### border-collapse?

`string`

###### border-color?

`string`

###### border-end-end-radius?

`string`

###### border-end-start-radius?

`string`

###### border-image?

`string`

###### border-image-outset?

`string`

###### border-image-repeat?

`string`

###### border-image-slice?

`string`

###### border-image-source?

`string`

###### border-image-width?

`string`

###### border-inline?

`string`

###### border-inline-color?

`string`

###### border-inline-end?

`string`

###### border-inline-end-color?

`string`

###### border-inline-end-style?

`string`

###### border-inline-end-width?

`string`

###### border-inline-start?

`string`

###### border-inline-start-color?

`string`

###### border-inline-start-style?

`string`

###### border-inline-start-width?

`string`

###### border-inline-style?

`string`

###### border-inline-width?

`string`

###### border-left?

`string`

###### border-left-color?

`string`

###### border-left-style?

`string`

###### border-left-width?

`string`

###### border-radius?

`string`

###### border-right?

`string`

###### border-right-color?

`string`

###### border-right-style?

`string`

###### border-right-width?

`string`

###### border-spacing?

`string`

###### border-start-end-radius?

`string`

###### border-start-start-radius?

`string`

###### border-style?

`string`

###### border-top?

`string`

###### border-top-color?

`string`

###### border-top-left-radius?

`string`

###### border-top-right-radius?

`string`

###### border-top-style?

`string`

###### border-top-width?

`string`

###### border-width?

`string`

###### bottom?

`string`

###### box-decoration-break?

`string`

###### box-shadow?

`string`

###### box-sizing?

`string`

###### break-after?

`string`

###### break-before?

`string`

###### break-inside?

`string`

###### caption-side?

`string`

###### caret-color?

`string`

###### clear?

`string`

###### clip?

`string`

###### clip-path?

`string`

###### clip-rule?

`string`

###### color?

`string`

###### color-interpolation?

`string`

###### color-interpolation-filters?

`string`

###### color-scheme?

`string`

###### column-count?

`string`

###### column-fill?

`string`

###### column-gap?

`string`

###### column-rule?

`string`

###### column-rule-color?

`string`

###### column-rule-style?

`string`

###### column-rule-width?

`string`

###### column-span?

`string`

###### column-width?

`string`

###### columns?

`string`

###### contain?

`string`

###### contain-intrinsic-block-size?

`string`

###### contain-intrinsic-height?

`string`

###### contain-intrinsic-inline-size?

`string`

###### contain-intrinsic-size?

`string`

###### contain-intrinsic-width?

`string`

###### container?

`string`

###### container-name?

`string`

###### container-type?

`string`

###### content?

`string`

###### content-visibility?

`string`

###### counter-increment?

`string`

###### counter-reset?

`string`

###### counter-set?

`string`

###### cursor?

`string`

###### cx?

`string`

###### cy?

`string`

###### d?

`string`

###### direction?

`string`

###### display?

`string`

###### dominant-baseline?

`string`

###### dynamic-range-limit?

`string`

###### empty-cells?

`string`

###### field-sizing?

`string`

###### fill?

`string`

###### fill-opacity?

`string`

###### fill-rule?

`string`

###### filter?

`string`

###### flex?

`string`

###### flex-basis?

`string`

###### flex-direction?

`string`

###### flex-flow?

`string`

###### flex-grow?

`string`

###### flex-shrink?

`string`

###### flex-wrap?

`string`

###### float?

`string`

###### flood-color?

`string`

###### flood-opacity?

`string`

###### font?

`string`

###### font-family?

`string`

###### font-feature-settings?

`string`

###### font-kerning?

`string`

###### font-optical-sizing?

`string`

###### font-palette?

`string`

###### font-size?

`string`

###### font-size-adjust?

`string`

###### font-stretch?

`string`

###### font-style?

`string`

###### font-synthesis?

`string`

###### font-synthesis-position?

`string`

###### font-synthesis-small-caps?

`string`

###### font-synthesis-style?

`string`

###### font-synthesis-weight?

`string`

###### font-variant?

`string`

###### font-variant-alternates?

`string`

###### font-variant-caps?

`string`

###### font-variant-east-asian?

`string`

###### font-variant-emoji?

`string`

###### font-variant-ligatures?

`string`

###### font-variant-numeric?

`string`

###### font-variant-position?

`string`

###### font-variation-settings?

`string`

###### font-weight?

`string`

###### forced-color-adjust?

`string`

###### gap?

`string`

###### grid?

`string`

###### grid-area?

`string`

###### grid-auto-columns?

`string`

###### grid-auto-flow?

`string`

###### grid-auto-rows?

`string`

###### grid-column?

`string`

###### grid-column-end?

`string`

###### grid-column-gap?

`string`

###### grid-column-start?

`string`

###### grid-gap?

`string`

###### grid-row?

`string`

###### grid-row-end?

`string`

###### grid-row-gap?

`string`

###### grid-row-start?

`string`

###### grid-template?

`string`

###### grid-template-areas?

`string`

###### grid-template-columns?

`string`

###### grid-template-rows?

`string`

###### height?

`string`

###### hyphenate-character?

`string`

###### hyphenate-limit-chars?

`string`

###### hyphens?

`string`

###### image-orientation?

`string`

###### image-rendering?

`string`

###### initial-letter?

`string`

###### inline-size?

`string`

###### inset?

`string`

###### inset-block?

`string`

###### inset-block-end?

`string`

###### inset-block-start?

`string`

###### inset-inline?

`string`

###### inset-inline-end?

`string`

###### inset-inline-start?

`string`

###### interactivity?

`string`

###### interpolate-size?

`string`

###### isolation?

`string`

###### justify-content?

`string`

###### justify-items?

`string`

###### justify-self?

`string`

###### left?

`string`

###### letter-spacing?

`string`

###### lighting-color?

`string`

###### line-break?

`string`

###### line-height?

`string`

###### list-style?

`string`

###### list-style-image?

`string`

###### list-style-position?

`string`

###### list-style-type?

`string`

###### margin?

`string`

###### margin-block?

`string`

###### margin-block-end?

`string`

###### margin-block-start?

`string`

###### margin-bottom?

`string`

###### margin-inline?

`string`

###### margin-inline-end?

`string`

###### margin-inline-start?

`string`

###### margin-left?

`string`

###### margin-right?

`string`

###### margin-top?

`string`

###### marker?

`string`

###### marker-end?

`string`

###### marker-mid?

`string`

###### marker-start?

`string`

###### mask?

`string`

###### mask-clip?

`string`

###### mask-composite?

`string`

###### mask-image?

`string`

###### mask-mode?

`string`

###### mask-origin?

`string`

###### mask-position?

`string`

###### mask-position-x?

`string`

###### mask-position-y?

`string`

###### mask-repeat?

`string`

###### mask-size?

`string`

###### mask-type?

`string`

###### math-depth?

`string`

###### math-shift?

`string`

###### math-style?

`string`

###### max-block-size?

`string`

###### max-height?

`string`

###### max-inline-size?

`string`

###### max-width?

`string`

###### min-block-size?

`string`

###### min-height?

`string`

###### min-inline-size?

`string`

###### min-width?

`string`

###### mix-blend-mode?

`string`

###### object-fit?

`string`

###### object-position?

`string`

###### object-view-box?

`string`

###### offset?

`string`

###### offset-anchor?

`string`

###### offset-distance?

`string`

###### offset-path?

`string`

###### offset-position?

`string`

###### offset-rotate?

`string`

###### opacity?

`string`

###### order?

`string`

###### orphans?

`string`

###### outline?

`string`

###### outline-color?

`string`

###### outline-offset?

`string`

###### outline-style?

`string`

###### outline-width?

`string`

###### overflow?

`string`

###### overflow-anchor?

`string`

###### overflow-block?

`string`

###### overflow-clip-margin?

`string`

###### overflow-inline?

`string`

###### overflow-wrap?

`string`

###### overflow-x?

`string`

###### overflow-y?

`string`

###### overlay?

`string`

###### overscroll-behavior?

`string`

###### overscroll-behavior-block?

`string`

###### overscroll-behavior-inline?

`string`

###### overscroll-behavior-x?

`string`

###### overscroll-behavior-y?

`string`

###### padding?

`string`

###### padding-block?

`string`

###### padding-block-end?

`string`

###### padding-block-start?

`string`

###### padding-bottom?

`string`

###### padding-inline?

`string`

###### padding-inline-end?

`string`

###### padding-inline-start?

`string`

###### padding-left?

`string`

###### padding-right?

`string`

###### padding-top?

`string`

###### page?

`string`

###### page-break-after?

`string`

###### page-break-before?

`string`

###### page-break-inside?

`string`

###### paint-order?

`string`

###### perspective?

`string`

###### perspective-origin?

`string`

###### place-content?

`string`

###### place-items?

`string`

###### place-self?

`string`

###### pointer-events?

`string`

###### position?

`string`

###### position-anchor?

`string`

###### position-area?

`string`

###### position-try?

`string`

###### position-try-fallbacks?

`string`

###### position-try-order?

`string`

###### position-visibility?

`string`

###### print-color-adjust?

`string`

###### quotes?

`string`

###### r?

`string`

###### reading-flow?

`string`

###### reading-order?

`string`

###### resize?

`string`

###### right?

`string`

###### rotate?

`string`

###### row-gap?

`string`

###### ruby-align?

`string`

###### ruby-position?

`string`

###### rx?

`string`

###### ry?

`string`

###### scale?

`string`

###### scroll-behavior?

`string`

###### scroll-initial-target?

`string`

###### scroll-margin?

`string`

###### scroll-margin-block?

`string`

###### scroll-margin-block-end?

`string`

###### scroll-margin-block-start?

`string`

###### scroll-margin-bottom?

`string`

###### scroll-margin-inline?

`string`

###### scroll-margin-inline-end?

`string`

###### scroll-margin-inline-start?

`string`

###### scroll-margin-left?

`string`

###### scroll-margin-right?

`string`

###### scroll-margin-top?

`string`

###### scroll-marker-group?

`string`

###### scroll-padding?

`string`

###### scroll-padding-block?

`string`

###### scroll-padding-block-end?

`string`

###### scroll-padding-block-start?

`string`

###### scroll-padding-bottom?

`string`

###### scroll-padding-inline?

`string`

###### scroll-padding-inline-end?

`string`

###### scroll-padding-inline-start?

`string`

###### scroll-padding-left?

`string`

###### scroll-padding-right?

`string`

###### scroll-padding-top?

`string`

###### scroll-snap-align?

`string`

###### scroll-snap-stop?

`string`

###### scroll-snap-type?

`string`

###### scroll-timeline?

`string`

###### scroll-timeline-axis?

`string`

###### scroll-timeline-name?

`string`

###### scrollbar-color?

`string`

###### scrollbar-gutter?

`string`

###### scrollbar-width?

`string`

###### shape-image-threshold?

`string`

###### shape-margin?

`string`

###### shape-outside?

`string`

###### shape-rendering?

`string`

###### stop-color?

`string`

###### stop-opacity?

`string`

###### stroke?

`string`

###### stroke-dasharray?

`string`

###### stroke-dashoffset?

`string`

###### stroke-linecap?

`string`

###### stroke-linejoin?

`string`

###### stroke-miterlimit?

`string`

###### stroke-opacity?

`string`

###### stroke-width?

`string`

###### tab-size?

`string`

###### table-layout?

`string`

###### text-align?

`string`

###### text-align-last?

`string`

###### text-anchor?

`string`

###### text-box?

`string`

###### text-box-edge?

`string`

###### text-box-trim?

`string`

###### text-combine-upright?

`string`

###### text-decoration?

`string`

###### text-decoration-color?

`string`

###### text-decoration-line?

`string`

###### text-decoration-skip-ink?

`string`

###### text-decoration-style?

`string`

###### text-decoration-thickness?

`string`

###### text-emphasis?

`string`

###### text-emphasis-color?

`string`

###### text-emphasis-position?

`string`

###### text-emphasis-style?

`string`

###### text-indent?

`string`

###### text-justify?

`string`

###### text-orientation?

`string`

###### text-overflow?

`string`

###### text-rendering?

`string`

###### text-shadow?

`string`

###### text-size-adjust?

`string`

###### text-spacing-trim?

`string`

###### text-transform?

`string`

###### text-underline-offset?

`string`

###### text-underline-position?

`string`

###### text-wrap?

`string`

###### text-wrap-mode?

`string`

###### text-wrap-style?

`string`

###### timeline-scope?

`string`

###### top?

`string`

###### touch-action?

`string`

###### transform?

`string`

###### transform-box?

`string`

###### transform-origin?

`string`

###### transform-style?

`string`

###### transition?

`string`

###### transition-behavior?

`string`

###### transition-delay?

`string`

###### transition-duration?

`string`

###### transition-property?

`string`

###### transition-timing-function?

`string`

###### translate?

`string`

###### unicode-bidi?

`string`

###### user-select?

`string`

###### vector-effect?

`string`

###### vertical-align?

`string`

###### view-timeline?

`string`

###### view-timeline-axis?

`string`

###### view-timeline-inset?

`string`

###### view-timeline-name?

`string`

###### view-transition-class?

`string`

###### view-transition-name?

`string`

###### visibility?

`string`

###### white-space?

`string`

###### white-space-collapse?

`string`

###### widows?

`string`

###### width?

`string`

###### will-change?

`string`

###### word-break?

`string`

###### word-spacing?

`string`

###### word-wrap?

`string`

###### writing-mode?

`string`

###### x?

`string`

###### y?

`string`

###### z-index?

`string`

###### zoom?

`string`

#### Returns

`void`

#### Throws

If a name or a value is wrong.

#### Inherited from

`INamedValues.set`
