[@solidora/cryptography](../../index.md) / [deterministic](../index.md) / ITestSigningKeyPair

# Interface: ITestSigningKeyPair

Key material declared in tests: what a deterministic provider's generateKeyPair() returns.

## Properties

### privateKey

> **privateKey**: `Uint8Array`

The private key, PKCS#8 DER.

***

### publicKey

> **publicKey**: `Uint8Array`

The public key, raw (Ed25519: 32 bytes; ECDSA P-256: 65 bytes, uncompressed).
