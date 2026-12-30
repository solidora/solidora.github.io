[@solidora/web-page](../../index.md) / [deterministic](../index.md) / IInitialElements

# Interface: IInitialElements

Declares what the body, or an element, contains at first, in order.

## Methods

### withElement()

> **withElement**\<`K`\>(`kind`, `options?`, `configure?`): `IInitialElements`

Adds an element, e.g. `withElement("input", { id: "name", value: "Ada" })`. Its kind can have
the type of an input: `withElement("input[type='number']", { id: "age" })`. `configure` declares
what it contains: `withElement("ul", {}, (list) => list.withElement("li"))`.

#### Type Parameters

##### K

`K` *extends* [`CreatableElementKind`](../../index/type-aliases/CreatableElementKind.md) \| [`TypedInput`](../../index/type-aliases/TypedInput.md)

#### Parameters

##### kind

`K`

##### options?

[`ElementOptions`](../type-aliases/ElementOptions.md)\<`K`\>

##### configure?

(`element`) => `IInitialElements`

#### Returns

`IInitialElements`

#### Throws

If any of it is invalid, or `configure` is not a function returning what it
was given.
