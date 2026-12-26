[@solidora/filesystem](../../index.md) / [index](../index.md) / FileStreamFormats

# Interface: FileStreamFormats

Each format `streamRead` reads a file as, and what one piece then is.

## Properties

### bytes

> **bytes**: `Uint8Array`

Pieces of the raw content.

***

### lines

> **lines**: `string`

One line of text at a time, without its `\n` or `\r\n`.

***

### text

> **text**: `string`

Pieces of text, decoded as `read` does. A character is never cut in two.
