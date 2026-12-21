[@solidora/random](../../index.md) / [index](../index.md) / INativeRandomSource

# Interface: INativeRandomSource

A source `asNative()` draws from: `cryptoRandomSource`, `mathRandomSource` or
`bestEffortRandomSource`. Only `conformTo("secure")` types a provider as secure.

## Extended by

- [`IBestEffortRandomSource`](IBestEffortRandomSource.md)
- [`ICryptoRandomSource`](ICryptoRandomSource.md)
- [`IMathRandomSource`](IMathRandomSource.md)

## Properties

### \[nativeSource\]

> `readonly` **\[nativeSource\]**: `true`

Type-only mark: never set at runtime.

***

### name

> `readonly` **name**: `"crypto"` \| `"mathRandom"` \| `"bestEffort"`

The source's name, for logs and error messages.
