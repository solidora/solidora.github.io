[@solidora/process](../../index.md) / [index](../index.md) / IProcessOptions

# Interface: IProcessOptions

What the options of `run` and `streamRun` have in common.

## Extended by

- [`IProcessRunOptions`](IProcessRunOptions.md)
- [`IProcessStreamRunOptions`](IProcessStreamRunOptions.md)

## Properties

### currentDirectory?

> `readonly` `optional` **currentDirectory?**: `string`

Where the program runs. Default: the current directory of the caller.

***

### environmentVariables?

> `readonly` `optional` **environmentVariables?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Added to the environment variables of the caller, replacing those of the same name.

***

### errorOutput?

> `readonly` `optional` **errorOutput?**: [`ProcessOutput`](../type-aliases/ProcessOutput.md)

Where its errors and warnings go. Default: `errorOutput` of what the method returns. It can be
the same path or stream as `output`: a path then gets both in the order they are printed, a
stream in nearly that order.

***

### input?

> `readonly` `optional` **input?**: [`ProcessInput`](../type-aliases/ProcessInput.md)

What the program reads. Default: nothing, which the program knows at once.

***

### output?

> `readonly` `optional` **output?**: [`ProcessOutput`](../type-aliases/ProcessOutput.md)

Where what the program prints goes. Default: `output` of what the method returns.

***

### signal?

> `readonly` `optional` **signal?**: `AbortSignal`

Terminates the program once aborted, as `dispose` does: the call then throws the signal's
reason as is, after the program has ended.
