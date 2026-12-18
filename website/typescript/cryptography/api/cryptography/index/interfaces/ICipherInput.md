[@solidora/cryptography](../../index.md) / [index](../index.md) / ICipherInput

# Interface: ICipherInput

Inputs of one authenticated encryption or decryption.

## Properties

### additionalData?

> `optional` **additionalData?**: `Uint8Array`\<`ArrayBufferLike`\>

Associated data: authenticated, not encrypted.

***

### data

> **data**: `Uint8Array`

Plain data to encrypt, or encrypted data to decrypt.

***

### key

> **key**: [`ICryptoKey`](ICryptoKey.md)

The key.

***

### nonce

> **nonce**: `Uint8Array`

The nonce, `nonceBytes` long.
