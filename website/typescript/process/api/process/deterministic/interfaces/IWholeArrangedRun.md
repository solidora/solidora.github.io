[@solidora/process](../../index.md) / [deterministic](../index.md) / IWholeArrangedRun

# Interface: IWholeArrangedRun

Everything is received, then everything is printed.

## Extends

- [`IArrangedRunBase`](IArrangedRunBase.md)

## Properties

### args?

> `readonly` `optional` **args?**: readonly `string`[]

The arguments expected, exactly. Without it, any are accepted.

#### Inherited from

[`IArrangedRunBase`](IArrangedRunBase.md).[`args`](IArrangedRunBase.md#args)

***

### errorOutput?

> `readonly` `optional` **errorOutput?**: [`ProcessContent`](../../index/type-aliases/ProcessContent.md)

The errors and warnings it prints, after `output`. Default: nothing.

***

### eventSequence?

> `readonly` `optional` **eventSequence?**: `undefined`

Tells the order of what happens instead: not with the others.

***

### exitCode?

> `readonly` `optional` **exitCode?**: `number`

Default 0. Not used when a signal ends the program.

#### Inherited from

[`IArrangedRunBase`](IArrangedRunBase.md).[`exitCode`](IArrangedRunBase.md#exitcode)

***

### input?

> `readonly` `optional` **input?**: [`ProcessContent`](../../index/type-aliases/ProcessContent.md)

The whole input expected. Without it, any is accepted.

***

### output?

> `readonly` `optional` **output?**: [`ProcessContent`](../../index/type-aliases/ProcessContent.md)

What the program prints. Default: nothing.
