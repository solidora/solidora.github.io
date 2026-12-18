[@solidora/cryptography](../../index.md) / [index](../index.md) / ecdsaP256SigningAlgorithm

# Variable: ecdsaP256SigningAlgorithm

> `const` **ecdsaP256SigningAlgorithm**: [`ISigningAlgorithm`](../interfaces/ISigningAlgorithm.md)

ECDSA over P-256 with SHA-256 (JWT `ES256`): supported everywhere, never the default.
65-byte uncompressed raw public keys; 64-byte `r || s` signatures, always low-S. Signatures
are randomized, except from a deterministic provider, which signs as RFC 6979 specifies.
