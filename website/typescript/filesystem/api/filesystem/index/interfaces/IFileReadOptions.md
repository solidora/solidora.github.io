[@solidora/filesystem](../../index.md) / [index](../index.md) / IFileReadOptions

# Interface: IFileReadOptions\<TFormat\>

Options of `read`.

## Extends

- [`IAbortableOptions`](IAbortableOptions.md)

## Type Parameters

### TFormat

`TFormat` *extends* [`FileFormat`](../type-aliases/FileFormat.md)

## Properties

### as

> `readonly` **as**: `TFormat`

The format to return the file as.

***

### signal?

> `readonly` `optional` **signal?**: `AbortSignal`

Stops the operation once aborted: it then throws the signal's reason as is. A call the system
has already started, such as the copy of one file, ends first.

#### Inherited from

[`IAbortableOptions`](IAbortableOptions.md).[`signal`](IAbortableOptions.md#signal)
