[@solidora/identifier](../../index.md) / [index](../index.md) / IRandomIdOptions

# Interface: IRandomIdOptions

Options of a `"randomId"`.

## Properties

### alphabet?

> `readonly` `optional` **alphabet?**: `string`

The characters to draw from, each with the same chances: at least 2, all different.
Default the 64 URL-safe characters `A-Z`, `a-z`, `0-9`, `_` and `-`.

***

### length?

> `readonly` `optional` **length?**: `number`

How many characters: a safe integer of at least 1. Default 21.
