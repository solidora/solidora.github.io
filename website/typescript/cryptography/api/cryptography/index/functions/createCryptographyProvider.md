[@solidora/cryptography](../../index.md) / [index](../index.md) / createCryptographyProvider

# Function: createCryptographyProvider()

> **createCryptographyProvider**(): [`ICryptographyProviderBuilder`](../interfaces/ICryptographyProviderBuilder.md)

Starts building a cryptography provider: `asNative()` for real randomness and keys from
WebCrypto. Defaults: SHA-256, HMAC-SHA-256, AES-256-GCM and Ed25519.

## Returns

[`ICryptographyProviderBuilder`](../interfaces/ICryptographyProviderBuilder.md)
