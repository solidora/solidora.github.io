[@solidora/cryptography](../../index.md) / [index](../index.md) / ISigningKeyPair

# Interface: ISigningKeyPair\<TPrivateKey\>

A signing key pair.

## Type Parameters

### TPrivateKey

`TPrivateKey` *extends* [`SigningPrivateKey`](../type-aliases/SigningPrivateKey.md) = [`SigningPrivateKey`](../type-aliases/SigningPrivateKey.md)

## Properties

### privateKey

> **privateKey**: `TPrivateKey`

Signs.

***

### publicKey

> **publicKey**: [`SigningPublicKey`](../type-aliases/SigningPublicKey.md)

Verifies.
