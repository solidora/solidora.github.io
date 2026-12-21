[@solidora/core](../../index.md) / [index](../index.md) / ISecureRandomByteGenerator

# Interface: ISecureRandomByteGenerator

Draws random bytes from a cryptographically secure source. It has the same shape as
`IRandomByteGenerator`, so TypeScript can't tell them apart: the name states the intent.

## Extends

- [`IRandomByteGenerator`](IRandomByteGenerator.md)

## Extended by

- [`ISecureRandomSource`](ISecureRandomSource.md)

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

#### Overrides

[`IRandomByteGenerator`](IRandomByteGenerator.md).[`generateBytes`](IRandomByteGenerator.md#generatebytes)
