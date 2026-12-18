[@solidora/cryptography](../../index.md) / [index](../index.md) / ICryptographyProviderBuilder

# Interface: ICryptographyProviderBuilder

Builds a system cryptography provider.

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

> **withBestEffort**(`bestEffort`): `ICryptographyProviderBuilder`

Sets fallbacks, tried in order when the runtime lacks the configured algorithm. None by default.

#### Parameters

##### bestEffort

[`IBestEffort`](IBestEffort.md)

#### Returns

`ICryptographyProviderBuilder`

***

### withEncryptionAlgorithm()

> **withEncryptionAlgorithm**(`algorithm`): `ICryptographyProviderBuilder`

Sets the encryption algorithm; `aesGcm256EncryptionAlgorithm` by default.

#### Parameters

##### algorithm

[`IEncryptionAlgorithm`](IEncryptionAlgorithm.md)

#### Returns

`ICryptographyProviderBuilder`

***

### withHashAlgorithm()

> **withHashAlgorithm**(`algorithm`): `ICryptographyProviderBuilder`

Sets the hash algorithm, also used by HMAC; `sha256HashAlgorithm` by default.

#### Parameters

##### algorithm

[`IHashAlgorithm`](IHashAlgorithm.md)

#### Returns

`ICryptographyProviderBuilder`

***

### withSigningAlgorithm()

> **withSigningAlgorithm**(`algorithm`): `ICryptographyProviderBuilder`

Sets the signing algorithm; `ed25519SigningAlgorithm` by default.

#### Parameters

##### algorithm

[`ISigningAlgorithm`](ISigningAlgorithm.md)

#### Returns

`ICryptographyProviderBuilder`
