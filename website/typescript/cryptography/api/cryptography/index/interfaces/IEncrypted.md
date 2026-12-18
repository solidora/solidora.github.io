[@solidora/cryptography](../../index.md) / [index](../index.md) / IEncrypted

# Interface: IEncrypted

What `encrypt` returns. The nonce is not secret: it travels with the encrypted data.

## Properties

### data

> **data**: `Uint8Array`

The encrypted bytes, followed by the algorithm's authentication tag.

***

### nonce

> **nonce**: `Uint8Array`

The nonce ("number used once") drawn for this encryption.
