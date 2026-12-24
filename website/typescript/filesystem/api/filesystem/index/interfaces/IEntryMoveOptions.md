[@solidora/filesystem](../../index.md) / [index](../index.md) / IEntryMoveOptions

# Interface: IEntryMoveOptions

Options of `move`. The original stays when its signal is aborted.

## Extends

- [`IAbortableOptions`](IAbortableOptions.md)

## Properties

### signal?

> `readonly` `optional` **signal?**: `AbortSignal`

Stops the operation once aborted: it then throws the signal's reason as is. A call the system
has already started, such as the copy of one file, ends first.

#### Inherited from

[`IAbortableOptions`](IAbortableOptions.md).[`signal`](IAbortableOptions.md#signal)

***

### whenExists?

> `readonly` `optional` **whenExists?**: `"throw"` \| `"replace"`

What to do when something exists at the destination: `"throw"` a `FilesystemError` whose reason
is `"alreadyExists"` (default), looked up just before the move, or `"replace"` a file by a
file, or an empty directory by a directory.
