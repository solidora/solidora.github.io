[@solidora/web-page](../../index.md) / [deterministic](../index.md) / IManualWebPageOptions

# Interface: IManualWebPageOptions

What a manual page is at first. For each method, the last call wins.

## Methods

### withInitialBody()

> **withInitialBody**(`configure`): `IManualWebPageOptions`

What the body contains at first, which the code can change afterwards, e.g.
`withInitialBody((body) => body.withElement("button", { id: "save" }))`. Default: nothing.

#### Parameters

##### configure

(`body`) => [`IInitialElements`](IInitialElements.md)

#### Returns

`IManualWebPageOptions`

#### Throws

If `configure` is not a function returning what it was given.

***

### withKeyboard()

> **withKeyboard**(`keyboard`): `IManualWebPageOptions`

The keyboard of the user, whatever the computer that runs the test. Default: `"pc"`.

#### Parameters

##### keyboard

[`Keyboard`](../type-aliases/Keyboard.md)

#### Returns

`IManualWebPageOptions`

#### Throws

If `keyboard` is not one.
