[@solidora/filesystem](../../index.md) / [index](../index.md) / IEntryCopyOptions

# Interface: IEntryCopyOptions

Options of `copy`. The files already copied when its signal is aborted stay.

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
is `"alreadyExists"` (default), or `"replace"` existing files, a directory keeping its other
entries.

***

### withDescendants?

> `readonly` `optional` **withDescendants?**: `boolean`

Copies a directory with everything inside it, at any depth: required for a directory. Default
`false`.
