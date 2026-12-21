[@solidora/cryptography](../../index.md) / [deterministic](../index.md) / createCryptographyProvider

# Function: createCryptographyProvider()

> **createCryptographyProvider**(): [`IDeterministicCryptographyProviderBuilder`](../interfaces/IDeterministicCryptographyProviderBuilder.md)

Starts building a deterministic cryptography provider, for tests: pick a mode,
`asArranged((arrange) => …)` to declare the bytes, nonces and keys it returns, or
`asDrivenBy((drive) => drive.withSource(source))` to derive them from a byte source;
everything else runs the real algorithms. ECDSA P-256 signatures follow RFC 6979, so they are
reproducible too.

## Returns

[`IDeterministicCryptographyProviderBuilder`](../interfaces/IDeterministicCryptographyProviderBuilder.md)
