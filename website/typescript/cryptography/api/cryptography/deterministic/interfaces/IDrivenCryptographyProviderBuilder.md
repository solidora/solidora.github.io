[@solidora/cryptography](../../index.md) / [deterministic](../index.md) / IDrivenCryptographyProviderBuilder

# Interface: IDrivenCryptographyProviderBuilder

Builds a deterministic cryptography provider whose values come from a byte source, one
`generateBytes` call per value, in call order: random bytes as asked, nonces, raw encryption
and authentication keys of their algorithm's length, an Ed25519 key pair from a 32-byte seed,
and an ECDSA P-256 key pair from 32-byte draws until one is a valid scalar. Other signing
algorithms can't be derived: `signing.generateKeyPair()` throws a `TypeError`.

## Methods

### create()

> **create**(): [`ICryptographyProvider`](../../index/interfaces/ICryptographyProvider.md)

Builds the provider. Each provider reads the source as it goes: two providers share it.

#### Returns

[`ICryptographyProvider`](../../index/interfaces/ICryptographyProvider.md)

#### Throws

If the runtime has no `crypto.subtle` and `crypto.getRandomValues`.

***

### withBestEffort()

> **withBestEffort**(`bestEffort`): `IDrivenCryptographyProviderBuilder`

Sets fallbacks, tried in order when the configured algorithm is unsupported.

#### Parameters

##### bestEffort

[`IBestEffort`](../../index/interfaces/IBestEffort.md)

#### Returns

`IDrivenCryptographyProviderBuilder`

A new builder; this one is unchanged.

***

### withEncryptionAlgorithm()

> **withEncryptionAlgorithm**(`algorithm`): `IDrivenCryptographyProviderBuilder`

Sets the encryption algorithm; `aesGcm256EncryptionAlgorithm` by default.

#### Parameters

##### algorithm

[`IEncryptionAlgorithm`](../../index/interfaces/IEncryptionAlgorithm.md)

#### Returns

`IDrivenCryptographyProviderBuilder`

A new builder; this one is unchanged.

***

### withHashAlgorithm()

> **withHashAlgorithm**(`algorithm`): `IDrivenCryptographyProviderBuilder`

Sets the hash algorithm, also used by HMAC; `sha256HashAlgorithm` by default.

#### Parameters

##### algorithm

[`IHashAlgorithm`](../../index/interfaces/IHashAlgorithm.md)

#### Returns

`IDrivenCryptographyProviderBuilder`

A new builder; this one is unchanged.

***

### withSigningAlgorithm()

> **withSigningAlgorithm**(`algorithm`): `IDrivenCryptographyProviderBuilder`

Sets the signing algorithm; `ed25519SigningAlgorithm` by default.

#### Parameters

##### algorithm

[`ISigningAlgorithm`](../../index/interfaces/ISigningAlgorithm.md)

#### Returns

`IDrivenCryptographyProviderBuilder`

A new builder; this one is unchanged.

***

### withUnsupportedAlgorithms()

> **withUnsupportedAlgorithms**(`algorithms`): `IDrivenCryptographyProviderBuilder`

Behaves as if the runtime lacked these algorithms, to test fallbacks and errors anywhere.

#### Parameters

##### algorithms

readonly ([`IHashAlgorithm`](../../index/interfaces/IHashAlgorithm.md) \| [`IEncryptionAlgorithm`](../../index/interfaces/IEncryptionAlgorithm.md) \| [`ISigningAlgorithm`](../../index/interfaces/ISigningAlgorithm.md))[]

#### Returns

`IDrivenCryptographyProviderBuilder`

A new builder; this one is unchanged.
