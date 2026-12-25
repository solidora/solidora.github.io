[@solidora/process](../../index.md) / [index](../index.md) / IProcessStreamRunOptions

# Interface: IProcessStreamRunOptions

Options of `streamRun`.

## Extends

- [`IProcessOptions`](IProcessOptions.md)

## Properties

### as?

> `readonly` `optional` **as?**: keyof ProcessStreamFormats

The format of the pieces of `output` and `errorOutput`. Default `"text"`.

***

### currentDirectory?

> `readonly` `optional` **currentDirectory?**: `string`

Where the program runs. Default: the current directory of the caller.

#### Inherited from

[`IProcessOptions`](IProcessOptions.md).[`currentDirectory`](IProcessOptions.md#currentdirectory)

***

### environmentVariables?

> `readonly` `optional` **environmentVariables?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Added to the environment variables of the caller, replacing those of the same name.

#### Inherited from

[`IProcessOptions`](IProcessOptions.md).[`environmentVariables`](IProcessOptions.md#environmentvariables)

***

### errorOutput?

> `readonly` `optional` **errorOutput?**: [`ProcessOutput`](../type-aliases/ProcessOutput.md)

Where its errors and warnings go. Default: `errorOutput` of what the method returns. It can be
the same path or stream as `output`: a path then gets both in the order they are printed, a
stream in nearly that order.

#### Inherited from

[`IProcessOptions`](IProcessOptions.md).[`errorOutput`](IProcessOptions.md#erroroutput)

***

### input?

> `readonly` `optional` **input?**: [`ProcessInput`](../type-aliases/ProcessInput.md)

What the program reads. Default: nothing, which the program knows at once.

#### Inherited from

[`IProcessOptions`](IProcessOptions.md).[`input`](IProcessOptions.md#input)

***

### output?

> `readonly` `optional` **output?**: [`ProcessOutput`](../type-aliases/ProcessOutput.md)

Where what the program prints goes. Default: `output` of what the method returns.

#### Inherited from

[`IProcessOptions`](IProcessOptions.md).[`output`](IProcessOptions.md#output)

***

### signal?

> `readonly` `optional` **signal?**: `AbortSignal`

Terminates the program once aborted, as `dispose` does: the call then throws the signal's
reason as is, after the program has ended.

#### Inherited from

[`IProcessOptions`](IProcessOptions.md).[`signal`](IProcessOptions.md#signal)
