[@solidora/filesystem](../../index.md) / [index](../index.md) / IFileStreamWriteOptions

# Interface: IFileStreamWriteOptions

Options of `streamWrite`. What is written when its signal is aborted stays.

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

> `readonly` `optional` **whenExists?**: `"throw"` \| `"replace"` \| `"append"`

What to do when the file exists, looked up once, when it is opened: `"append"` to its end
(default), `"replace"` its content, or `"throw"` a `FilesystemError` whose reason is
`"alreadyExists"`.
