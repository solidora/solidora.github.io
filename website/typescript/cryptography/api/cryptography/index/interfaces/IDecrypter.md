[@solidora/cryptography](../../index.md) / [index](../index.md) / IDecrypter

# Interface: IDecrypter

Decrypts.

## Extended by

- [`IEncryption`](IEncryption.md)

## Methods

### decrypt()

> **decrypt**(`options`): `Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Decrypts what `encrypt` returned. `additionalData`: the same associated data as encrypt.

#### Parameters

##### options

###### additionalData?

[`BytesLike`](../type-aliases/BytesLike.md)

###### encrypted

[`IEncrypted`](IEncrypted.md)

###### key

[`EncryptionKey`](../type-aliases/EncryptionKey.md)

#### Returns

`Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

#### Throws

If the data, nonce, key or associated data don't match
(tampering or a wrong key).
