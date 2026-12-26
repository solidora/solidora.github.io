[@solidora/filesystem](../../index.md) / [index](../index.md) / IDirectoryStreamListOptions

# Interface: IDirectoryStreamListOptions

Options of `streamList`.

## Extends

- [`IAbortableOptions`](IAbortableOptions.md)

## Properties

### signal?

> `readonly` `optional` **signal?**: `AbortSignal`

Stops the operation once aborted: it then throws the signal's reason as is. A call the system
has already started, such as the copy of one file, ends first.

#### Inherited from

[`IAbortableOptions`](IAbortableOptions.md).[`signal`](IAbortableOptions.md#signal)
