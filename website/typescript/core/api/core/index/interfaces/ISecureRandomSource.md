[@solidora/core](../../index.md) / [index](../index.md) / ISecureRandomSource

# Interface: ISecureRandomSource

A native cryptographically secure byte source, such as the `secureRandomness` of a native
`@solidora/cryptography` provider. Deterministic byte sources don't carry the mark, so they
can't be passed where a secure source is required. Type a parameter with it where only real
secure bytes may come in, and guard it at runtime with `isSecureRandomSource()`.

## Extends

- [`ISecureRandomByteGenerator`](ISecureRandomByteGenerator.md)

## Properties

### solidora.secureSource

> `readonly` **solidora.secureSource**: `true`

`true`: marks a native secure source. Never set it on a source that isn't one.

## Methods

### generateBytes()

> **generateBytes**(`options`): `Uint8Array`

Returns `length` bytes drawn from a cryptographically secure source.

#### Parameters

##### options

###### length

`number`

#### Returns

`Uint8Array`

#### Inherited from

[`ISecureRandomByteGenerator`](ISecureRandomByteGenerator.md).[`generateBytes`](ISecureRandomByteGenerator.md#generatebytes)
