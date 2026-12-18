[@solidora/cryptography](../../index.md) / [deterministic](../index.md) / IDeterministicCryptographyProviderBuilder

# Interface: IDeterministicCryptographyProviderBuilder

Builds a deterministic cryptography provider, for tests. Each value that replaces randomness
is declared either as Fixed, the same value on every call, or as a Sequence, each value once
in order, one more call throwing a `RangeError` so nothing is reused by accident. Declaring a
value again replaces its previous declaration. Hashing, authentication codes, decryption,
verification, import and export always run the real algorithm.

## Methods

### create()

> **create**(): [`ICryptographyProvider`](../../index/interfaces/ICryptographyProvider.md)

Builds the provider.

#### Returns

[`ICryptographyProvider`](../../index/interfaces/ICryptographyProvider.md)

#### Throws

If the runtime has no `crypto.subtle` and `crypto.getRandomValues`.

***

### withAuthenticationKeySequence()

> **withAuthenticationKeySequence**(`sequence`): `IDeterministicCryptographyProviderBuilder`

Each `messageAuthentication.generateKey()` returns a key with the next raw material.

#### Parameters

##### sequence

readonly `Uint8Array`\<`ArrayBufferLike`\>[]

#### Returns

`IDeterministicCryptographyProviderBuilder`

***

### withBestEffort()

> **withBestEffort**(`bestEffort`): `IDeterministicCryptographyProviderBuilder`

Sets fallbacks, tried in order when the configured algorithm is unsupported.

#### Parameters

##### bestEffort

[`IBestEffort`](../../index/interfaces/IBestEffort.md)

#### Returns

`IDeterministicCryptographyProviderBuilder`

***

### withBytesSequence()

> **withBytesSequence**(`sequence`): `IDeterministicCryptographyProviderBuilder`

Each `bytes.generate()` returns the next bytes; the call's length must match.

#### Parameters

##### sequence

readonly `Uint8Array`\<`ArrayBufferLike`\>[]

#### Returns

`IDeterministicCryptographyProviderBuilder`

***

### withEncryptionAlgorithm()

> **withEncryptionAlgorithm**(`algorithm`): `IDeterministicCryptographyProviderBuilder`

Sets the encryption algorithm; `aesGcm256EncryptionAlgorithm` by default.

#### Parameters

##### algorithm

[`IEncryptionAlgorithm`](../../index/interfaces/IEncryptionAlgorithm.md)

#### Returns

`IDeterministicCryptographyProviderBuilder`

***

### withEncryptionKeySequence()

> **withEncryptionKeySequence**(`sequence`): `IDeterministicCryptographyProviderBuilder`

Each `encryption.generateKey()` returns a key with the next raw material.

#### Parameters

##### sequence

readonly `Uint8Array`\<`ArrayBufferLike`\>[]

#### Returns

`IDeterministicCryptographyProviderBuilder`

***

### withFixedAuthenticationKey()

> **withFixedAuthenticationKey**(`key`): `IDeterministicCryptographyProviderBuilder`

Every `messageAuthentication.generateKey()` returns a key with this raw material.

#### Parameters

##### key

`Uint8Array`

#### Returns

`IDeterministicCryptographyProviderBuilder`

***

### withFixedBytes()

> **withFixedBytes**(`bytes`): `IDeterministicCryptographyProviderBuilder`

Every `bytes.generate()` returns these bytes; the call's length must match.

#### Parameters

##### bytes

`Uint8Array`

#### Returns

`IDeterministicCryptographyProviderBuilder`

***

### withFixedEncryptionKey()

> **withFixedEncryptionKey**(`key`): `IDeterministicCryptographyProviderBuilder`

Every `encryption.generateKey()` returns a key with this raw material.

#### Parameters

##### key

`Uint8Array`

#### Returns

`IDeterministicCryptographyProviderBuilder`

***

### withFixedNonce()

> **withFixedNonce**(`nonce`): `IDeterministicCryptographyProviderBuilder`

Every `encryption.encrypt()` uses this nonce.

#### Parameters

##### nonce

`Uint8Array`

#### Returns

`IDeterministicCryptographyProviderBuilder`

***

### withFixedSigningKeyPair()

> **withFixedSigningKeyPair**(`keyPair`): `IDeterministicCryptographyProviderBuilder`

Every `signing.generateKeyPair()` returns this key pair, e.g. from `testSigningKeyPairs`.

#### Parameters

##### keyPair

[`ITestSigningKeyPair`](ITestSigningKeyPair.md)

#### Returns

`IDeterministicCryptographyProviderBuilder`

***

### withHashAlgorithm()

> **withHashAlgorithm**(`algorithm`): `IDeterministicCryptographyProviderBuilder`

Sets the hash algorithm, also used by HMAC; `sha256HashAlgorithm` by default.

#### Parameters

##### algorithm

[`IHashAlgorithm`](../../index/interfaces/IHashAlgorithm.md)

#### Returns

`IDeterministicCryptographyProviderBuilder`

***

### withNonceSequence()

> **withNonceSequence**(`sequence`): `IDeterministicCryptographyProviderBuilder`

Each `encryption.encrypt()` uses the next nonce.

#### Parameters

##### sequence

readonly `Uint8Array`\<`ArrayBufferLike`\>[]

#### Returns

`IDeterministicCryptographyProviderBuilder`

***

### withSigningAlgorithm()

> **withSigningAlgorithm**(`algorithm`): `IDeterministicCryptographyProviderBuilder`

Sets the signing algorithm; `ed25519SigningAlgorithm` by default.

#### Parameters

##### algorithm

[`ISigningAlgorithm`](../../index/interfaces/ISigningAlgorithm.md)

#### Returns

`IDeterministicCryptographyProviderBuilder`

***

### withSigningKeyPairSequence()

> **withSigningKeyPairSequence**(`sequence`): `IDeterministicCryptographyProviderBuilder`

Each `signing.generateKeyPair()` returns the next key pair.

#### Parameters

##### sequence

readonly [`ITestSigningKeyPair`](ITestSigningKeyPair.md)[]

#### Returns

`IDeterministicCryptographyProviderBuilder`

***

### withUnsupportedAlgorithms()

> **withUnsupportedAlgorithms**(`algorithms`): `IDeterministicCryptographyProviderBuilder`

Behaves as if the runtime lacked these algorithms, to test fallbacks and errors anywhere.

#### Parameters

##### algorithms

readonly ([`IHashAlgorithm`](../../index/interfaces/IHashAlgorithm.md) \| [`IEncryptionAlgorithm`](../../index/interfaces/IEncryptionAlgorithm.md) \| [`ISigningAlgorithm`](../../index/interfaces/ISigningAlgorithm.md))[]

#### Returns

`IDeterministicCryptographyProviderBuilder`
