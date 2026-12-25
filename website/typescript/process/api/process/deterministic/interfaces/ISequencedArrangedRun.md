[@solidora/process](../../index.md) / [deterministic](../index.md) / ISequencedArrangedRun

# Interface: ISequencedArrangedRun\<TEvent\>

What happens, in order, e.g. for a program that asks questions, or runs until a signal.

## Extends

- [`IArrangedRunBase`](IArrangedRunBase.md)

## Type Parameters

### TEvent

`TEvent` = [`ProcessEvent`](../type-aliases/ProcessEvent.md)

## Properties

### args?

> `readonly` `optional` **args?**: readonly `string`[]

The arguments expected, exactly. Without it, any are accepted.

#### Inherited from

[`IArrangedRunBase`](IArrangedRunBase.md).[`args`](IArrangedRunBase.md#args)

***

### errorOutput?

> `readonly` `optional` **errorOutput?**: `undefined`

An event instead.

***

### eventSequence

> `readonly` **eventSequence**: readonly `TEvent`[]

One thing per event. The program ends by itself after the last one.

***

### exitCode?

> `readonly` `optional` **exitCode?**: `number`

Default 0. Not used when a signal ends the program.

#### Inherited from

[`IArrangedRunBase`](IArrangedRunBase.md).[`exitCode`](IArrangedRunBase.md#exitcode)

***

### input?

> `readonly` `optional` **input?**: `undefined`

An event instead.

***

### output?

> `readonly` `optional` **output?**: `undefined`

An event instead.
