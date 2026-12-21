[@solidora/cryptography](../index.md) / deterministic

# deterministic

Deterministic cryptography providers, for tests: declare the bytes, nonces and keys they
return (`asArranged()`), or derive them from a byte source (`asDrivenBy()`); hashing, authentication codes, encryption, verification, import and export run the
real algorithms, and ECDSA P-256 signs as RFC 6979 specifies, so every output is reproducible.
Never use them in production: their keys and nonces are known.

## Interfaces

- [IArrangedCryptographyOptions](interfaces/IArrangedCryptographyOptions.md)
- [IArrangedCryptographyProviderBuilder](interfaces/IArrangedCryptographyProviderBuilder.md)
- [IDeterministicCryptographyProviderBuilder](interfaces/IDeterministicCryptographyProviderBuilder.md)
- [IDrivenCryptographyOptions](interfaces/IDrivenCryptographyOptions.md)
- [IDrivenCryptographyProviderBuilder](interfaces/IDrivenCryptographyProviderBuilder.md)
- [ISourceDrivenCryptographyOptions](interfaces/ISourceDrivenCryptographyOptions.md)
- [ITestSigningKeyPair](interfaces/ITestSigningKeyPair.md)
- [ITestSigningKeyPairs](interfaces/ITestSigningKeyPairs.md)

## Type Aliases

- [IRandomByteGenerator](type-aliases/IRandomByteGenerator.md)

## Variables

- [testSigningKeyPairs](variables/testSigningKeyPairs.md)

## Functions

- [createCryptographyProvider](functions/createCryptographyProvider.md)

## References

### aesGcm256EncryptionAlgorithm

Re-exports [aesGcm256EncryptionAlgorithm](../index/variables/aesGcm256EncryptionAlgorithm.md)

***

### AuthenticationKey

Re-exports [AuthenticationKey](../index/type-aliases/AuthenticationKey.md)

***

### BytesLike

Re-exports [BytesLike](../index/type-aliases/BytesLike.md)

***

### DecryptionError

Re-exports [DecryptionError](../index/classes/DecryptionError.md)

***

### ecdsaP256SigningAlgorithm

Re-exports [ecdsaP256SigningAlgorithm](../index/variables/ecdsaP256SigningAlgorithm.md)

***

### ed25519SigningAlgorithm

Re-exports [ed25519SigningAlgorithm](../index/variables/ed25519SigningAlgorithm.md)

***

### EncryptionKey

Re-exports [EncryptionKey](../index/type-aliases/EncryptionKey.md)

***

### Exportable

Re-exports [Exportable](../index/type-aliases/Exportable.md)

***

### IAuthenticationCodeCreator

Re-exports [IAuthenticationCodeCreator](../index/interfaces/IAuthenticationCodeCreator.md)

***

### IAuthenticationCodeVerifier

Re-exports [IAuthenticationCodeVerifier](../index/interfaces/IAuthenticationCodeVerifier.md)

***

### IAuthenticationKeyExporter

Re-exports [IAuthenticationKeyExporter](../index/interfaces/IAuthenticationKeyExporter.md)

***

### IAuthenticationKeyGenerator

Re-exports [IAuthenticationKeyGenerator](../index/interfaces/IAuthenticationKeyGenerator.md)

***

### IAuthenticationKeyImporter

Re-exports [IAuthenticationKeyImporter](../index/interfaces/IAuthenticationKeyImporter.md)

***

### IBestEffort

Re-exports [IBestEffort](../index/interfaces/IBestEffort.md)

***

### ICipherInput

Re-exports [ICipherInput](../index/interfaces/ICipherInput.md)

***

### ICryptographyProvider

Re-exports [ICryptographyProvider](../index/interfaces/ICryptographyProvider.md)

***

### ICryptoKey

Re-exports [ICryptoKey](../index/interfaces/ICryptoKey.md)

***

### IDecrypter

Re-exports [IDecrypter](../index/interfaces/IDecrypter.md)

***

### IEncrypted

Re-exports [IEncrypted](../index/interfaces/IEncrypted.md)

***

### IEncrypter

Re-exports [IEncrypter](../index/interfaces/IEncrypter.md)

***

### IEncryption

Re-exports [IEncryption](../index/interfaces/IEncryption.md)

***

### IEncryptionAlgorithm

Re-exports [IEncryptionAlgorithm](../index/interfaces/IEncryptionAlgorithm.md)

***

### IEncryptionKeyExporter

Re-exports [IEncryptionKeyExporter](../index/interfaces/IEncryptionKeyExporter.md)

***

### IEncryptionKeyGenerator

Re-exports [IEncryptionKeyGenerator](../index/interfaces/IEncryptionKeyGenerator.md)

***

### IEncryptionKeyImporter

Re-exports [IEncryptionKeyImporter](../index/interfaces/IEncryptionKeyImporter.md)

***

### IExportableOption

Re-exports [IExportableOption](../index/interfaces/IExportableOption.md)

***

### IHashAlgorithm

Re-exports [IHashAlgorithm](../index/interfaces/IHashAlgorithm.md)

***

### IHasher

Re-exports [IHasher](../index/interfaces/IHasher.md)

***

### IHashing

Re-exports [IHashing](../index/interfaces/IHashing.md)

***

### IJsonWebKey

Re-exports [IJsonWebKey](../index/interfaces/IJsonWebKey.md)

***

### IMessageAuthentication

Re-exports [IMessageAuthentication](../index/interfaces/IMessageAuthentication.md)

***

### ISecureRandomByteGenerator

Re-exports [ISecureRandomByteGenerator](../index/interfaces/ISecureRandomByteGenerator.md)

***

### ISecureRandomness

Re-exports [ISecureRandomness](../index/interfaces/ISecureRandomness.md)

***

### ISequenceOptions

Renames and re-exports [IRandomByteGenerator](type-aliases/IRandomByteGenerator.md)

***

### ISignatureVerifier

Re-exports [ISignatureVerifier](../index/interfaces/ISignatureVerifier.md)

***

### ISigner

Re-exports [ISigner](../index/interfaces/ISigner.md)

***

### ISigning

Re-exports [ISigning](../index/interfaces/ISigning.md)

***

### ISigningAlgorithm

Re-exports [ISigningAlgorithm](../index/interfaces/ISigningAlgorithm.md)

***

### ISigningKeyPair

Re-exports [ISigningKeyPair](../index/interfaces/ISigningKeyPair.md)

***

### ISigningKeyPairGenerator

Re-exports [ISigningKeyPairGenerator](../index/interfaces/ISigningKeyPairGenerator.md)

***

### ISigningPrivateKeyExporter

Re-exports [ISigningPrivateKeyExporter](../index/interfaces/ISigningPrivateKeyExporter.md)

***

### ISigningPrivateKeyImporter

Re-exports [ISigningPrivateKeyImporter](../index/interfaces/ISigningPrivateKeyImporter.md)

***

### ISigningPublicKeyExporter

Re-exports [ISigningPublicKeyExporter](../index/interfaces/ISigningPublicKeyExporter.md)

***

### ISigningPublicKeyImporter

Re-exports [ISigningPublicKeyImporter](../index/interfaces/ISigningPublicKeyImporter.md)

***

### SequenceExhaustionBehavior

Renames and re-exports [IRandomByteGenerator](type-aliases/IRandomByteGenerator.md)

***

### sha256HashAlgorithm

Re-exports [sha256HashAlgorithm](../index/variables/sha256HashAlgorithm.md)

***

### sha384HashAlgorithm

Re-exports [sha384HashAlgorithm](../index/variables/sha384HashAlgorithm.md)

***

### sha512HashAlgorithm

Re-exports [sha512HashAlgorithm](../index/variables/sha512HashAlgorithm.md)

***

### SigningPrivateKey

Re-exports [SigningPrivateKey](../index/type-aliases/SigningPrivateKey.md)

***

### SigningPrivateKeySource

Re-exports [SigningPrivateKeySource](../index/type-aliases/SigningPrivateKeySource.md)

***

### SigningPublicKey

Re-exports [SigningPublicKey](../index/type-aliases/SigningPublicKey.md)

***

### SigningPublicKeySource

Re-exports [SigningPublicKeySource](../index/type-aliases/SigningPublicKeySource.md)

***

### SymmetricKeySource

Re-exports [SymmetricKeySource](../index/type-aliases/SymmetricKeySource.md)

***

### UnsupportedAlgorithmError

Re-exports [UnsupportedAlgorithmError](../index/classes/UnsupportedAlgorithmError.md)
