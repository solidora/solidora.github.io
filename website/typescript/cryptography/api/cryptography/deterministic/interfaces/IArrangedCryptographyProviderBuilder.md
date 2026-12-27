[@solidora/cryptography](../../index.md) / [deterministic](../index.md) / IArrangedCryptographyProviderBuilder

# Interface: IArrangedCryptographyProviderBuilder

Builds a deterministic cryptography provider whose values were declared in `asArranged()`.
Hashing, authentication codes, decryption, verification, import and export always run the
real algorithm.

## Methods

### create()

> **create**(): [`ICryptographyProvider`](../../index/interfaces/ICryptographyProvider.md)

Builds the provider. Each provider reads every declaration from its first value.

#### Returns

[`ICryptographyProvider`](../../index/interfaces/ICryptographyProvider.md)

#### Throws

If the runtime has no `crypto.subtle` and `crypto.getRandomValues`.

***

### withBestEffort()

> **withBestEffort**(`bestEffort`): `IArrangedCryptographyProviderBuilder`

Sets fallbacks, tried in order when the configured algorithm is unsupported.

#### Parameters

##### bestEffort

[`IBestEffort`](../../index/interfaces/IBestEffort.md)

#### Returns

`IArrangedCryptographyProviderBuilder`

A new builder; this one is unchanged.

***

### withEncryptionAlgorithm()

> **withEncryptionAlgorithm**(`algorithm`): `IArrangedCryptographyProviderBuilder`

Sets the encryption algorithm; `aesGcm256EncryptionAlgorithm` by default.

#### Parameters

##### algorithm

[`IEncryptionAlgorithm`](../../index/interfaces/IEncryptionAlgorithm.md)

#### Returns

`IArrangedCryptographyProviderBuilder`

A new builder; this one is unchanged.

***

### withHashAlgorithm()

> **withHashAlgorithm**(`algorithm`): `IArrangedCryptographyProviderBuilder`

Sets the hash algorithm, also used by HMAC; `sha256HashAlgorithm` by default.

#### Parameters

##### algorithm

[`IHashAlgorithm`](../../index/interfaces/IHashAlgorithm.md)

#### Returns

`IArrangedCryptographyProviderBuilder`

A new builder; this one is unchanged.

***

### withSigningAlgorithm()

> **withSigningAlgorithm**(`algorithm`): `IArrangedCryptographyProviderBuilder`

Sets the signing algorithm; `ed25519SigningAlgorithm` by default.

#### Parameters

##### algorithm

[`ISigningAlgorithm`](../../index/interfaces/ISigningAlgorithm.md)

#### Returns

`IArrangedCryptographyProviderBuilder`

A new builder; this one is unchanged.

***

### withUnsupportedAlgorithms()

> **withUnsupportedAlgorithms**(`algorithms`): `IArrangedCryptographyProviderBuilder`

Behaves as if the runtime lacked these algorithms, to test fallbacks and errors anywhere.

#### Parameters

##### algorithms

readonly ([`IHashAlgorithm`](../../index/interfaces/IHashAlgorithm.md) \| [`IEncryptionAlgorithm`](../../index/interfaces/IEncryptionAlgorithm.md) \| [`ISigningAlgorithm`](../../index/interfaces/ISigningAlgorithm.md))[]

#### Returns

`IArrangedCryptographyProviderBuilder`

A new builder; this one is unchanged.
