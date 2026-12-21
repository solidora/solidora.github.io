[@solidora/random](../../index.md) / [index](../index.md) / cryptoRandomSource

# Variable: cryptoRandomSource

> `const` **cryptoRandomSource**: [`ICryptoRandomSource`](../interfaces/ICryptoRandomSource.md)

`crypto.getRandomValues` only, with no fallback: a provider throws when created where the
runtime lacks it. `asNative().conformTo("secure")` uses it too.
