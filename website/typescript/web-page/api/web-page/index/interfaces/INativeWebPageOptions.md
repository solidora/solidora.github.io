[@solidora/web-page](../../index.md) / [index](../index.md) / INativeWebPageOptions

# Interface: INativeWebPageOptions

What a native page is at first.

## Methods

### withInitialBody()

> **withInitialBody**(`initial`): `INativeWebPageOptions`

What the body contains at first: it replaces everything that is there, when the provider is
created, e.g. `withInitialBody([{ kind: "button", attributes: { id: "save" } }])`, or with a
function, `withInitialBody((body) => body.with("button", { id: "save" }))`. Default: the body
stays as it is.

#### Parameters

##### initial

[`InitialBody`](../type-aliases/InitialBody.md)

#### Returns

`INativeWebPageOptions`

#### Throws

If any of it is wrong, or two elements have the same id.
