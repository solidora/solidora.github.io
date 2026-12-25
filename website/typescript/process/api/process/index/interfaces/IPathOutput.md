[@solidora/process](../../index.md) / [index](../index.md) / IPathOutput

# Interface: IPathOutput

An output written to a file.

## Properties

### path

> `readonly` **path**: `string`

The file, created if needed: absolute, or relative to the current directory of the caller.

***

### whenExists?

> `readonly` `optional` **whenExists?**: `"append"` \| `"replace"` \| `"throw"`

What to do when the file exists: `"append"` to its end (default), `"replace"` its content, or
`"throw"` a `ProcessError` whose reason is `"fileAlreadyExists"`, without starting the program.
