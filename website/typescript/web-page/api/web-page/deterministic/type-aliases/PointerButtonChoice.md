[@solidora/web-page](../../index.md) / [deterministic](../index.md) / PointerButtonChoice

# Type Alias: PointerButtonChoice

> **PointerButtonChoice** = \{ `button?`: `Exclude`\<[`PointerButton`](../../index/type-aliases/PointerButton.md), `"extra"`\>; `buttonNumber?`: `undefined`; \} \| \{ `button`: `"extra"`; `buttonNumber`: `number`; \}

A button of the pointer: an `"extra"` one also needs its number.

## Union Members

### Type Literal

\{ `button?`: `Exclude`\<[`PointerButton`](../../index/type-aliases/PointerButton.md), `"extra"`\>; `buttonNumber?`: `undefined`; \}

#### button?

> `readonly` `optional` **button?**: `Exclude`\<[`PointerButton`](../../index/type-aliases/PointerButton.md), `"extra"`\>

Default: `"primary"`.

#### buttonNumber?

> `readonly` `optional` **buttonNumber?**: `undefined`

***

### Type Literal

\{ `button`: `"extra"`; `buttonNumber`: `number`; \}

#### button

> `readonly` **button**: `"extra"`

#### buttonNumber

> `readonly` **buttonNumber**: `number`

4 or more: the first three buttons have a name.
