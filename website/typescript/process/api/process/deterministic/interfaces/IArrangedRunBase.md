[@solidora/process](../../index.md) / [deterministic](../index.md) / IArrangedRunBase

# Interface: IArrangedRunBase

What all arranged runs have in common.

## Extended by

- [`ISequencedArrangedRun`](ISequencedArrangedRun.md)
- [`IWholeArrangedRun`](IWholeArrangedRun.md)

## Properties

### args?

> `readonly` `optional` **args?**: readonly `string`[]

The arguments expected, exactly. Without it, any are accepted.

***

### exitCode?

> `readonly` `optional` **exitCode?**: `number`

Default 0. Not used when a signal ends the program.
