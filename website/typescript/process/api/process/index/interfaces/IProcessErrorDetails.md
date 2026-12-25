[@solidora/process](../../index.md) / [index](../index.md) / IProcessErrorDetails

# Interface: IProcessErrorDetails

What a `ProcessError` tells about the program that couldn't be started.

## Properties

### cause?

> `readonly` `optional` **cause?**: `unknown`

The system's own error.

***

### path?

> `readonly` `optional` **path?**: `string`

The file or directory the reason is about, if it isn't the program.

***

### program

> `readonly` **program**: `string`

The program, as it was given.

***

### reason

> `readonly` **reason**: [`ProcessErrorReason`](../type-aliases/ProcessErrorReason.md)

Why it couldn't be started.
