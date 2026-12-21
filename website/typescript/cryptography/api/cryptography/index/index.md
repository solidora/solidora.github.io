[@solidora/cryptography](../index.md) / index

# index

Injectable cryptography: secure bytes, hashing, message authentication, authenticated
encryption and signatures over WebCrypto, through an `ICryptographyProvider`.
Real in production; deterministic in tests with `@solidora/cryptography/deterministic`.

## Classes

- [DecryptionError](classes/DecryptionError.md)
- [UnsupportedAlgorithmError](classes/UnsupportedAlgorithmError.md)

## Interfaces

- [IAuthenticationCodeCreator](interfaces/IAuthenticationCodeCreator.md)
- [IAuthenticationCodeVerifier](interfaces/IAuthenticationCodeVerifier.md)
- [IAuthenticationKeyExporter](interfaces/IAuthenticationKeyExporter.md)
- [IAuthenticationKeyGenerator](interfaces/IAuthenticationKeyGenerator.md)
- [IAuthenticationKeyImporter](interfaces/IAuthenticationKeyImporter.md)
- [IBestEffort](interfaces/IBestEffort.md)
- [ICipherInput](interfaces/ICipherInput.md)
- [ICryptographyProvider](interfaces/ICryptographyProvider.md)
- [ICryptographyProviderBuilder](interfaces/ICryptographyProviderBuilder.md)
- [ICryptoKey](interfaces/ICryptoKey.md)
- [IDecrypter](interfaces/IDecrypter.md)
- [IEncrypted](interfaces/IEncrypted.md)
- [IEncrypter](interfaces/IEncrypter.md)
- [IEncryption](interfaces/IEncryption.md)
- [IEncryptionAlgorithm](interfaces/IEncryptionAlgorithm.md)
- [IEncryptionKeyExporter](interfaces/IEncryptionKeyExporter.md)
- [IEncryptionKeyGenerator](interfaces/IEncryptionKeyGenerator.md)
- [IEncryptionKeyImporter](interfaces/IEncryptionKeyImporter.md)
- [IExportableOption](interfaces/IExportableOption.md)
- [IHashAlgorithm](interfaces/IHashAlgorithm.md)
- [IHasher](interfaces/IHasher.md)
- [IHashing](interfaces/IHashing.md)
- [IJsonWebKey](interfaces/IJsonWebKey.md)
- [IMessageAuthentication](interfaces/IMessageAuthentication.md)
- [INativeCryptographyProviderBuilder](interfaces/INativeCryptographyProviderBuilder.md)
- [ISecureRandomByteGenerator](interfaces/ISecureRandomByteGenerator.md)
- [ISecureRandomness](interfaces/ISecureRandomness.md)
- [ISignatureVerifier](interfaces/ISignatureVerifier.md)
- [ISigner](interfaces/ISigner.md)
- [ISigning](interfaces/ISigning.md)
- [ISigningAlgorithm](interfaces/ISigningAlgorithm.md)
- [ISigningKeyPair](interfaces/ISigningKeyPair.md)
- [ISigningKeyPairGenerator](interfaces/ISigningKeyPairGenerator.md)
- [ISigningPrivateKeyExporter](interfaces/ISigningPrivateKeyExporter.md)
- [ISigningPrivateKeyImporter](interfaces/ISigningPrivateKeyImporter.md)
- [ISigningPublicKeyExporter](interfaces/ISigningPublicKeyExporter.md)
- [ISigningPublicKeyImporter](interfaces/ISigningPublicKeyImporter.md)

## Type Aliases

- [AuthenticationKey](type-aliases/AuthenticationKey.md)
- [BytesLike](type-aliases/BytesLike.md)
- [EncryptionKey](type-aliases/EncryptionKey.md)
- [Exportable](type-aliases/Exportable.md)
- [SigningPrivateKey](type-aliases/SigningPrivateKey.md)
- [SigningPrivateKeySource](type-aliases/SigningPrivateKeySource.md)
- [SigningPublicKey](type-aliases/SigningPublicKey.md)
- [SigningPublicKeySource](type-aliases/SigningPublicKeySource.md)
- [SymmetricKeySource](type-aliases/SymmetricKeySource.md)

## Variables

- [aesGcm256EncryptionAlgorithm](variables/aesGcm256EncryptionAlgorithm.md)
- [ecdsaP256SigningAlgorithm](variables/ecdsaP256SigningAlgorithm.md)
- [ed25519SigningAlgorithm](variables/ed25519SigningAlgorithm.md)
- [sha256HashAlgorithm](variables/sha256HashAlgorithm.md)
- [sha384HashAlgorithm](variables/sha384HashAlgorithm.md)
- [sha512HashAlgorithm](variables/sha512HashAlgorithm.md)

## Functions

- [createCryptographyProvider](functions/createCryptographyProvider.md)
