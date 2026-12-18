[@solidora/cryptography](../../index.md) / [index](../index.md) / BytesLike

# Type Alias: BytesLike

> **BytesLike** = `Uint8Array` \| `string`

Bytes, or a string encoded as UTF-8 with no Unicode normalization: "é" as one code point and
as "e" followed by a combining accent give different bytes, as in every language.
A string holding a lone surrogate is refused with a `TypeError` rather than silently encoded
as U+FFFD, since languages whose strings are always UTF-8 cannot hold it.
