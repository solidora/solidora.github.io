[@solidora/cryptography](../../index.md) / [index](../index.md) / IEncrypter

# Interface: IEncrypter

Encrypts.

## Extended by

- [`IEncryption`](IEncryption.md)

## Methods

### encrypt()

> **encrypt**(`options`): `Promise`\<[`IEncrypted`](IEncrypted.md)\>

Encrypts `data` under a fresh nonce: a nonce must never repeat with the same key.
`additionalData` is the AEAD "associated data": authenticated but not encrypted (a header,
a record id); decrypting needs the same value.

#### Parameters

##### options

###### additionalData?

[`BytesLike`](../type-aliases/BytesLike.md)

###### data

[`BytesLike`](../type-aliases/BytesLike.md)

###### key

[`EncryptionKey`](../type-aliases/EncryptionKey.md)

#### Returns

`Promise`\<[`IEncrypted`](IEncrypted.md)\>
