[@solidora/web-page](../../index.md) / [deterministic](../index.md) / IManualWebPageOptions

# Interface: IManualWebPageOptions

What a manual page is at first. For each method, the last call wins.

## Methods

### withInitialBody()

> **withInitialBody**(`initial`): `IManualWebPageOptions`

What the body contains at first, which the code can change afterwards, e.g.
`withInitialBody([{ kind: "button", attributes: { id: "save" } }])`, or with a function,
`withInitialBody((body) => body.with("button", { id: "save" }))`. Default: nothing. The listeners
of these elements are there too: the pages that a builder creates share their functions.

#### Parameters

##### initial

[`InitialBody`](../../index/type-aliases/InitialBody.md)

#### Returns

`IManualWebPageOptions`

#### Throws

If any of it is wrong, or two elements have the same id.

***

### withKeyboard()

> **withKeyboard**(`keyboard`): `IManualWebPageOptions`

The keyboard of the actor, whatever the computer that runs the test. Default: `"pc"`.

#### Parameters

##### keyboard

[`Keyboard`](../type-aliases/Keyboard.md)

#### Returns

`IManualWebPageOptions`

#### Throws

If `keyboard` is not one.
