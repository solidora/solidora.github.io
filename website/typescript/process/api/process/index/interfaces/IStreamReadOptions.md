[@solidora/process](../../index.md) / [index](../index.md) / IStreamReadOptions

# Interface: IStreamReadOptions\<TFormat\>

Options to read a content piece by piece.

## Type Parameters

### TFormat

`TFormat` *extends* keyof [`ProcessStreamFormats`](ProcessStreamFormats.md) = `"text"`

## Properties

### as?

> `readonly` `optional` **as?**: `TFormat`

What each piece is given as. Default `"text"`.
