[@solidora/filesystem](../../index.md) / [index](../index.md) / IFileStreamReadOptions

# Interface: IFileStreamReadOptions\<TFormat\>

Options of `streamRead`.

## Extends

- [`IAbortableOptions`](IAbortableOptions.md)

## Type Parameters

### TFormat

`TFormat` *extends* [`FileStreamFormat`](../type-aliases/FileStreamFormat.md)

## Properties

### as

> `readonly` **as**: `TFormat`

The format of the pieces.

***

### signal?

> `readonly` `optional` **signal?**: `AbortSignal`

Stops the operation once aborted: it then throws the signal's reason as is. A call the system
has already started, such as the copy of one file, ends first.

#### Inherited from

[`IAbortableOptions`](IAbortableOptions.md).[`signal`](IAbortableOptions.md#signal)
