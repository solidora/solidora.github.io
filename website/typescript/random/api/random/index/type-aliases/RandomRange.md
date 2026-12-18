[@solidora/random](../../index.md) / [index](../index.md) / RandomRange

# Type Alias: RandomRange

> **RandomRange** = [`LowerBound`](LowerBound.md) & [`UpperBound`](UpperBound.md) & `object`

An interval to draw from: exactly one lower bound, one upper bound, and what to draw.
`"whole"` draws an integer inside the interval, `"fractional"` any number inside it.

## Type Declaration

### as

> **as**: `"whole"` \| `"fractional"`
