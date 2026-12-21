---
order: 3
replaces: "`crypto.subtle`, `crypto.getRandomValues()`"
---

# Cryptography

[`@solidora/cryptography`](https://www.npmjs.com/package/@solidora/cryptography) makes cryptography an injectable dependency. Code that hashes, authenticates, encrypts or signs receives a provider instead of calling `crypto.subtle` directly. WebCrypto in production. Deterministic in tests: declared keys and nonces, reproducible signatures.

ESM and CommonJS, tree-shakable, for Node, browsers, Deno, Bun and Workers.

::: warning Pre-1.0
`@solidora/cryptography` is still before its first major version and may get breaking changes.
:::

## Install

::: code-group

```bash [npm]
npm install @solidora/cryptography
```

```bash [deno]
deno add jsr:@solidora/cryptography
```

:::

## Quick start

```ts
import {
  createCryptographyProvider,
  type ISigner,
  type SigningPrivateKey,
} from "@solidora/cryptography";

class ReceiptSigner {
  constructor(
    private readonly signing: ISigner,
    private readonly privateKey: SigningPrivateKey,
  ) {}

  sign(receipt: string): Promise<Uint8Array> {
    return this.signing.sign({ privateKey: this.privateKey, data: receipt });
  }
}

const cryptography = createCryptographyProvider().asNative().create();
const { privateKey } = await cryptography.signing.generateKeyPair();
const signer = new ReceiptSigner(cryptography.signing, privateKey);
```

```ts
import {
  createCryptographyProvider,
  testSigningKeyPairs,
} from "@solidora/cryptography/deterministic";

const cryptography = createCryptographyProvider()
  .asArranged((arrange) => arrange.withFixedSigningKeyPair(testSigningKeyPairs.ed25519[0]))
  .create();
const { privateKey } = await cryptography.signing.generateKeyPair();
const signer = new ReceiptSigner(cryptography.signing, privateKey);

expect(await signer.sign("order 42")).toEqual(await signer.sign("order 42"));
```

## API

`createCryptographyProvider().asNative()` builds a provider on the runtime's WebCrypto. The provider is grouped by role. Every method takes one options object. Each action also has its own interface (`ISecureRandomByteGenerator`, `IHasher`, `IEncrypter`, `IDecrypter`, `ISigner`, `ISignatureVerifier`, …), so a service that only verifies signatures can never sign.

| Group | Methods | Default |
| --- | --- | --- |
| `secureRandomness` | `generateBytes({ length })` | WebCrypto CSPRNG |
| `hashing` | `hash({ data })` | SHA-256 |
| `messageAuthentication` | `create`, `verify`, `generateKey`, `importKey`, `exportKey` | HMAC-SHA-256 |
| `encryption` | `encrypt`, `decrypt`, `generateKey`, `importKey`, `exportKey` | AES-256-GCM |
| `signing` | `sign`, `verify`, `generateKeyPair`, `importPublicKey`, `importPrivateKey`, `exportPublicKey`, `exportPrivateKey` | Ed25519 |

Inputs are a `Uint8Array` or a string, encoded as UTF-8. `verify` methods return `false` on a wrong signature or code. They never throw for that.

### Keys

Keys are typed by role (`EncryptionKey`, `AuthenticationKey`, `SigningPrivateKey`, `SigningPublicKey`), so passing an encryption key to `messageAuthentication.create` is a compile error. Secret and private keys can't be exported unless they were generated or imported with `{ exportable: true }`.

### Algorithms

The builder swaps the defaults for other algorithms:

```ts
import {
  createCryptographyProvider,
  ecdsaP256SigningAlgorithm,
  sha512HashAlgorithm,
} from "@solidora/cryptography";

const cryptography = createCryptographyProvider()
  .asNative()
  .withHashAlgorithm(sha512HashAlgorithm) // also HMAC-SHA-512
  .withSigningAlgorithm(ecdsaP256SigningAlgorithm) // JWT ES256
  .create();
```

An algorithm the runtime lacks throws an `UnsupportedAlgorithmError`, and nothing falls back silently. `withBestEffort({ signing: [...] })` lists the fallbacks you accept, and `await cryptography.assertUsable()` checks support upfront.

## Deterministic providers

`@solidora/cryptography/deterministic` replaces every source of randomness. Hashing, authentication codes, decryption, verification, import and export still run the real algorithms. Pick a mode first: `asArranged((arrange) => …)` to declare each value, or `asDrivenBy((drive) => drive.withSource(source))` to derive them all from a byte source. A mode's inputs go in its function; the algorithm settings (`withHashAlgorithm`, `withBestEffort`, …) come after the mode.

### Arranged

In the `arrange` function, declare each value you need, either fixed or as a sequence:

| Declares | Fixed | Sequence |
| --- | --- | --- |
| `secureRandomness.generateBytes` results | `withFixedRandomBytes` | `withRandomBytesSequence` |
| encryption nonces | `withFixedNonce` | `withNonceSequence` |
| encryption keys | `withFixedEncryptionKey` | `withEncryptionKeySequence` |
| authentication keys | `withFixedAuthenticationKey` | `withAuthenticationKeySequence` |
| signing key pairs | `withFixedSigningKeyPair` | `withSigningKeyPairSequence` |

A sequence returns each value once, in order. Its `whenExhausted` option is `"throw"` (the default), `"cycle"` or `"repeatLast"`. Using a value you didn't declare throws a `TypeError` that names the builder methods.

```ts
const cryptography = createCryptographyProvider()
  .asArranged((arrange) => arrange.withNonceSequence([nonceA, nonceB], { whenExhausted: "cycle" }))
  .create();
```

### Driven

`asDrivenBy((drive) => drive.withSource(source))` takes any `{ generateBytes({ length }) }` source, such as a seeded one, and draws every value from it, one call per value, in call order: random bytes, nonces, encryption and authentication keys, and Ed25519 or ECDSA P-256 key pairs. The same source output gives the same keys in every solidora language. The source is required: a function that doesn't set it doesn't compile.

```ts
const cryptography = createCryptographyProvider()
  .asDrivenBy((drive) => drive.withSource({ generateBytes: ({ length }) => seededBytes(length) }))
  .create();
const key = await cryptography.encryption.generateKey(); // the same key on every run
```

### Both modes

Ed25519 signatures are deterministic by design, and ECDSA signatures follow RFC 6979, so both are reproducible. `testSigningKeyPairs` holds ready-made key pairs for each algorithm. They are public and protect nothing.

::: danger
Never use a deterministic provider in production: its keys and nonces are known.
:::

## Links

- [API reference](/typescript/cryptography/api/)
- [Source on GitHub](https://github.com/solidora/cryptography-ts)
- [npm](https://www.npmjs.com/package/@solidora/cryptography) and [JSR](https://jsr.io/@solidora/cryptography)
