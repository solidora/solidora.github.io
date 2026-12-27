[@solidora/cryptography](../../index.md) / [index](../index.md) / INativeCryptographyProviderBuilder

# Interface: INativeCryptographyProviderBuilder

Builds a native cryptography provider.

## Methods

### create()

> **create**(): [`ICryptographyProvider`](ICryptographyProvider.md)

Builds the provider. Algorithm support is resolved later, on first use or on
`assertUsable()`.

#### Returns

[`ICryptographyProvider`](ICryptographyProvider.md)

#### Throws

If the runtime has no `crypto.subtle` and `crypto.getRandomValues`.

***

### withBestEffort()

> **withBestEffort**(`bestEffort`): `INativeCryptographyProviderBuilder`

Sets fallbacks, tried in order when the runtime lacks the configured algorithm. None by default.

#### Parameters

##### bestEffort

[`IBestEffort`](IBestEffort.md)

#### Returns

`INativeCryptographyProviderBuilder`

A new builder; this one is unchanged.

***

### withEncryptionAlgorithm()

> **withEncryptionAlgorithm**(`algorithm`): `INativeCryptographyProviderBuilder`

Sets the encryption algorithm; `aesGcm256EncryptionAlgorithm` by default.

#### Parameters

##### algorithm

[`IEncryptionAlgorithm`](IEncryptionAlgorithm.md)

#### Returns

`INativeCryptographyProviderBuilder`

A new builder; this one is unchanged.

***

### withHashAlgorithm()

> **withHashAlgorithm**(`algorithm`): `INativeCryptographyProviderBuilder`

Sets the hash algorithm, also used by HMAC; `sha256HashAlgorithm` by default.

#### Parameters

##### algorithm

[`IHashAlgorithm`](IHashAlgorithm.md)

#### Returns

`INativeCryptographyProviderBuilder`

A new builder; this one is unchanged.

***

### withSigningAlgorithm()

> **withSigningAlgorithm**(`algorithm`): `INativeCryptographyProviderBuilder`

Sets the signing algorithm; `ed25519SigningAlgorithm` by default.

#### Parameters

##### algorithm

[`ISigningAlgorithm`](ISigningAlgorithm.md)

#### Returns

`INativeCryptographyProviderBuilder`

A new builder; this one is unchanged.
