[@solidora/process](../../index.md) / [index](../index.md) / ProcessStreamFormats

# Interface: ProcessStreamFormats

Each format `streamRun` gives the outputs as, and what one piece then is.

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

Pieces of text, decoded as `run` does. A character is never cut in two.
