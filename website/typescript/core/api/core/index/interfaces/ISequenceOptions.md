[@solidora/core](../../index.md) / [index](../index.md) / ISequenceOptions

# Interface: ISequenceOptions

Options of a declared sequence.

## Properties

### whenExhausted?

> `readonly` `optional` **whenExhausted?**: [`SequenceExhaustionBehavior`](../type-aliases/SequenceExhaustionBehavior.md)

What happens after the last value: `"throw"` (default) throws a `RangeError`, `"cycle"`
starts again from the first value, `"repeatLast"` returns the last value forever.
