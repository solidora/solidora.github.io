---
replaces: "`crypto.subtle`, `crypto.getRandomValues()`"
---

# @solidora/cryptography ([v0.3.1-typescript](https://github.com/solidora/cryptography-ts/tree/cryptography-v0.3.1))

[`@solidora/cryptography`](https://npmx.dev/package/@solidora/cryptography) makes cryptography an injectable dependency. Code that hashes, authenticates, encrypts or signs receives a provider instead of calling `crypto.subtle` directly. WebCrypto in production. Deterministic in tests: declared keys and nonces, reproducible signatures.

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

`generateBytes` has no size limit: it draws 64 KiB at a time, the most that `crypto.getRandomValues()` accepts in one call.

### Encryption

`encrypt({ key, data, additionalData? })` draws a new nonce on each call and returns it with the encrypted data. The nonce isn't secret: store or send both together, and give them back to `decrypt`.

```ts
const key = await cryptography.encryption.generateKey();
const encrypted = await cryptography.encryption.encrypt({
  key,
  data: "card 4242",
  additionalData: "customer 7", // authenticated, not encrypted
});

const decrypted = await cryptography.encryption.decrypt({
  key,
  encrypted, // { nonce, data }
  additionalData: "customer 7", // the same value, or it throws
});
new TextDecoder().decode(decrypted); // "card 4242"
```

`additionalData` ties the encrypted data to its context: here, what was encrypted for one customer can't be decrypted for another. `decrypt` throws a `DecryptionError` when the key, the nonce, the data or the additional data don't match.

### Keys

Keys are typed by role (`EncryptionKey`, `AuthenticationKey`, `SigningPrivateKey`, `SigningPublicKey`), so passing an encryption key to `messageAuthentication.create` is a compile error. Secret and private keys can't be exported unless they were generated or imported with `{ exportable: true }`. Public keys always can.

| Keys | Import and export formats |
| --- | --- |
| authentication | `raw`, `jwk` |
| encryption | `raw` (32 bytes), `jwk` |
| signing, public | `raw` (32 bytes for Ed25519, 65 for ECDSA), `spki`, `jwk` |
| signing, private | `pkcs8`, `jwk` |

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

The hash algorithms are `sha256HashAlgorithm`, `sha384HashAlgorithm` and `sha512HashAlgorithm`. The signing algorithms are `ed25519SigningAlgorithm` and `ecdsaP256SigningAlgorithm`. The only encryption algorithm is `aesGcm256EncryptionAlgorithm`.

Each setting returns a new builder and leaves the one it is called on unchanged, so a builder can be shared safely.

### Unsupported algorithms

Some runtimes lack an algorithm, such as Ed25519 in older browsers. Using it then throws an `UnsupportedAlgorithmError`: nothing falls back silently. To accept another signing algorithm, list it:

```ts
const cryptography = createCryptographyProvider()
  .asNative()
  .withBestEffort({ signing: [ecdsaP256SigningAlgorithm] })
  .create();

await cryptography.assertUsable(); // throws if neither is supported
cryptography.signing.algorithm.name; // "Ed25519", or "ECDSA-P256" where Ed25519 is missing
```

Support is checked once, on first use, or upfront with `assertUsable()`. With fallbacks, reading `signing.algorithm` before that throws. Store its `name` with your keys and signatures, to know later which algorithm made them.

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

An authentication key takes 64 bytes with SHA-256 and 128 with SHA-384 or SHA-512, an encryption key and a key pair 32, and a nonce 12. ECDSA draws 32 bytes again when they can't make a valid key, which almost never happens.

### Both modes

Ed25519 signatures are deterministic by design, and ECDSA signatures follow RFC 6979, so both are reproducible. `testSigningKeyPairs` holds ready-made key pairs for each algorithm. They are public and protect nothing.

`withUnsupportedAlgorithms([...])` makes the provider behave as if the runtime lacked these algorithms, to test your fallbacks and error handling anywhere:

```ts
const cryptography = createCryptographyProvider()
  .asArranged((arrange) => arrange.withFixedSigningKeyPair(testSigningKeyPairs.ecdsaP256[0]))
  .withBestEffort({ signing: [ecdsaP256SigningAlgorithm] })
  .withUnsupportedAlgorithms([ed25519SigningAlgorithm])
  .create();
```

::: danger
Never use a deterministic provider in production: its keys and nonces are known, and its ECDSA code is not constant-time.
:::

## Errors

- `TypeError`: a wrong argument, such as a key of the wrong kind, or a failed import.
- `RangeError`: a wrong length, or a used-up sequence.
- `DecryptionError`: the key, nonce, data or additional data don't match.
- `UnsupportedAlgorithmError`: the runtime lacks the algorithm, and every fallback you listed.

## Notes

Node.js 20.4 to 20.19 print one `ExperimentalWarning` the first time Ed25519 is used. Node.js 20.20 and later don't.

## Links

- [API reference](/typescript/cryptography/api/)
- [Source on GitHub](https://github.com/solidora/cryptography-ts)
- [npm](https://npmx.dev/package/@solidora/cryptography) and [JSR](https://jsr.io/@solidora/cryptography)
