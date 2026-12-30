[@solidora/web-page](../../index.md) / [deterministic](../index.md) / IManualElementsGetter

# Interface: IManualElementsGetter

Finds elements that have a `user`.

## Methods

### getElements()

#### Call Signature

> **getElements**\<`K`\>(`kind`, `filter?`): readonly [`ManualElement`](../type-aliases/ManualElement.md)\<`K`\>[]

Every element of this kind inside, in page order, or an empty list. The list doesn't change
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

readonly [`ManualElement`](../type-aliases/ManualElement.md)\<`K`\>[]

##### Throws

If `kind` is unknown, or `filter` has a wrong class or attribute.

#### Call Signature

> **getElements**\<`S`\>(`selector`): readonly [`ManualElements`](../type-aliases/ManualElements.md)\[[`SelectedKind`](../../index/type-aliases/SelectedKind.md)\<`S`\>\][]

Every element inside that a CSS selector finds, in page order, or an empty list, e.g.
`getElements("ul#tasks > li.done")` or `getElements("input[required], textarea")`. As in the
DOM, the first parts of the selector can be outside of this element.

##### Type Parameters

###### S

`S` *extends* `string`

##### Parameters

###### selector

[`ElementSelector`](../../index/type-aliases/ElementSelector.md)\<`S`\>

##### Returns

readonly [`ManualElements`](../type-aliases/ManualElements.md)\[[`SelectedKind`](../../index/type-aliases/SelectedKind.md)\<`S`\>\][]

##### Throws

If `selector` is not one that `ElementSelector` accepts.
