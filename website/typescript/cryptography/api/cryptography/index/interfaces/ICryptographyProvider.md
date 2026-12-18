[@solidora/cryptography](../../index.md) / [index](../index.md) / ICryptographyProvider

# Interface: ICryptographyProvider

All roles, one group each. Inject the whole provider, a group, or a single role.

## Properties

### bytes

> `readonly` **bytes**: [`ISecureByteGenerator`](ISecureByteGenerator.md)

Secure random bytes.

***

### encryption

> `readonly` **encryption**: [`IEncryption`](IEncryption.md)

Authenticated encryption.

***

### hashing

> `readonly` **hashing**: [`IHashing`](IHashing.md)

Hashing.

***

### messageAuthentication

> `readonly` **messageAuthentication**: [`IMessageAuthentication`](IMessageAuthentication.md)

Message authentication codes (HMAC).

***

### signing

> `readonly` **signing**: [`ISigning`](ISigning.md)

Signatures.

## Methods

### assertUsable()

> **assertUsable**(): `Promise`\<`void`\>

Resolves every algorithm now rather than on first use (e.g. at startup), so an unsupported
configuration fails early. Calling it again returns the known result.

#### Returns

`Promise`\<`void`\>

#### Throws

If an algorithm and all its fallbacks are unsupported.
