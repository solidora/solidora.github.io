[@solidora/time](../../index.md) / [deterministic](../index.md) / ITimeSequenceOptions

# Interface: ITimeSequenceOptions

Options of an arranged time sequence.

## Extends

- [`ISequenceOptions`](../type-aliases/ISequenceOptions.md)

## Properties

### pausedFromDepth?

> `readonly` `optional` **pausedFromDepth?**: `number`

Pauses time for clock reads from this callback nesting depth on; defaults to `Infinity`.
`1` keeps every timer callback's reads at its due time.
