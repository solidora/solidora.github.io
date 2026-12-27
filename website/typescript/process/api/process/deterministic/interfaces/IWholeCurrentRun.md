[@solidora/process](../../index.md) / [deterministic](../index.md) / IWholeCurrentRun

# Interface: IWholeCurrentRun

Everything our own program reads is there from the start.

## Extends

- [`ICurrentRunBase`](ICurrentRunBase.md)

## Properties

### args?

> `readonly` `optional` **args?**: readonly `string`[]

What `current.args` gives. Default: none.

#### Inherited from

[`ICurrentRunBase`](ICurrentRunBase.md).[`args`](ICurrentRunBase.md#args)

***

### eventSequence?

> `readonly` `optional` **eventSequence?**: `undefined`

Tells the order of what happens instead: not with `input`.

***

### input?

> `readonly` `optional` **input?**: [`ProcessContent`](../../index/type-aliases/ProcessContent.md)

The whole input. Default: nothing.
