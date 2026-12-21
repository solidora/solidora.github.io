[@solidora/cryptography](../../index.md) / [deterministic](../index.md) / IArrangedCryptographyOptions

# Interface: IArrangedCryptographyOptions

The declarations of `asArranged()`. Each value that replaces randomness is declared either as
Fixed, the same value on every call, or as a Sequence, each value once in order, then what its
`whenExhausted` option says (by default one more call throws a `RangeError`, so nothing is
reused by accident). Declaring a value again replaces its previous declaration.

## Methods

### withAuthenticationKeySequence()

> **withAuthenticationKeySequence**(`keys`, `options?`): `IArrangedCryptographyOptions`

Each `messageAuthentication.generateKey()` returns a key with the next raw material.

#### Parameters

##### keys

readonly `Uint8Array`\<`ArrayBufferLike`\>[]

##### options?

`any`

#### Returns

`IArrangedCryptographyOptions`

***

### withEncryptionKeySequence()

> **withEncryptionKeySequence**(`keys`, `options?`): `IArrangedCryptographyOptions`

Each `encryption.generateKey()` returns a key with the next raw material.

#### Parameters

##### keys

readonly `Uint8Array`\<`ArrayBufferLike`\>[]

##### options?

`any`

#### Returns

`IArrangedCryptographyOptions`

***

### withFixedAuthenticationKey()

> **withFixedAuthenticationKey**(`key`): `IArrangedCryptographyOptions`

Every `messageAuthentication.generateKey()` returns a key with this raw material.

#### Parameters

##### key

`Uint8Array`

#### Returns

`IArrangedCryptographyOptions`

***

### withFixedEncryptionKey()

> **withFixedEncryptionKey**(`key`): `IArrangedCryptographyOptions`

Every `encryption.generateKey()` returns a key with this raw material.

#### Parameters

##### key

`Uint8Array`

#### Returns

`IArrangedCryptographyOptions`

***

### withFixedNonce()

> **withFixedNonce**(`nonce`): `IArrangedCryptographyOptions`

Every `encryption.encrypt()` uses this nonce.

#### Parameters

##### nonce

`Uint8Array`

#### Returns

`IArrangedCryptographyOptions`

***

### withFixedRandomBytes()

> **withFixedRandomBytes**(`bytes`): `IArrangedCryptographyOptions`

Every `secureRandomness.generateBytes()` returns these bytes; the call's length must match.

#### Parameters

##### bytes

`Uint8Array`

#### Returns

`IArrangedCryptographyOptions`

***

### withFixedSigningKeyPair()

> **withFixedSigningKeyPair**(`keyPair`): `IArrangedCryptographyOptions`

Every `signing.generateKeyPair()` returns this key pair, e.g. from `testSigningKeyPairs`.

#### Parameters

##### keyPair

[`ITestSigningKeyPair`](ITestSigningKeyPair.md)

#### Returns

`IArrangedCryptographyOptions`

***

### withNonceSequence()

> **withNonceSequence**(`nonces`, `options?`): `IArrangedCryptographyOptions`

Each `encryption.encrypt()` uses the next nonce.

#### Parameters

##### nonces

readonly `Uint8Array`\<`ArrayBufferLike`\>[]

##### options?

`any`

#### Returns

`IArrangedCryptographyOptions`

***

### withRandomBytesSequence()

> **withRandomBytesSequence**(`byteArrays`, `options?`): `IArrangedCryptographyOptions`

Each `secureRandomness.generateBytes()` returns the next bytes; the call's length must match.

#### Parameters

##### byteArrays

readonly `Uint8Array`\<`ArrayBufferLike`\>[]

##### options?

`any`

#### Returns

`IArrangedCryptographyOptions`

***

### withSigningKeyPairSequence()

> **withSigningKeyPairSequence**(`keyPairs`, `options?`): `IArrangedCryptographyOptions`

Each `signing.generateKeyPair()` returns the next key pair.

#### Parameters

##### keyPairs

readonly [`ITestSigningKeyPair`](ITestSigningKeyPair.md)[]

##### options?

`any`

#### Returns

`IArrangedCryptographyOptions`
