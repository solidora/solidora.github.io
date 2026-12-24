[@solidora/filesystem](../../index.md) / [index](../index.md) / FileFormats

# Interface: FileFormats

Each format `read` returns a file as.

## Properties

### bytes

> **bytes**: `Uint8Array`

The raw content.

***

### text

> **text**: `string`

Text decoded as UTF-8. As in Node, invalid bytes become U+FFFD.
