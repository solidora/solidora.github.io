[@solidora/process](../../index.md) / [deterministic](../index.md) / ISequencedCurrentRun

# Interface: ISequencedCurrentRun\<TEvent\>

What happens to our own program, in order. Each event is the other end of the one of a started
program: an `input` comes, and waits until it is read. A `signal` comes, once the code handles
it. An `output` or an `errorOutput` waits until exactly this is printed, even in several pieces:
anything else throws. After the last one, the input ends.

## Extends

- [`ICurrentRunBase`](ICurrentRunBase.md)

## Type Parameters

### TEvent

`TEvent` = [`ProcessEvent`](../type-aliases/ProcessEvent.md)

## Properties

### args?

> `readonly` `optional` **args?**: readonly `string`[]

What `current.args` gives. Default: none.

#### Inherited from

[`ICurrentRunBase`](ICurrentRunBase.md).[`args`](ICurrentRunBase.md#args)

***

### eventSequence

> `readonly` **eventSequence**: readonly `TEvent`[]

One thing per event.

***

### input?

> `readonly` `optional` **input?**: `undefined`

An event instead.
