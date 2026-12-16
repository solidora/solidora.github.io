[@solidora/random](../../index.md) / [index](../index.md) / RandomManyRange

# Type Alias: RandomManyRange

> **RandomManyRange** = [`RandomRange`](RandomRange.md) & `object`

A range for `generateMany`: the range of `generate`, how many numbers to draw, and whether
they must all differ.

## Type Declaration

### count

> **count**: `number`

How many numbers to draw: a safe integer of at least 0.

### distinct?

> `optional` **distinct?**: `boolean`

`true` to draw numbers that all differ, `false` by default.
