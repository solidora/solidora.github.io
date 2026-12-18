[@solidora/cryptography](../../index.md) / [deterministic](../index.md) / testSigningKeyPairs

# Variable: testSigningKeyPairs

> `const` **testSigningKeyPairs**: [`ITestSigningKeyPairs`](../interfaces/ITestSigningKeyPairs.md)

Ready-made key pairs for tests only, the same in every solidora language: each is derived
from a public label (solidora/_shared-spec, cryptography/signing.json), so they protect
nothing. Each read returns fresh copies.
