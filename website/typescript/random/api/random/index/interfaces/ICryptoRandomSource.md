[@solidora/random](../../index.md) / [index](../index.md) / ICryptoRandomSource

# Interface: ICryptoRandomSource

`cryptoRandomSource`: the one source `conformTo("secure")` accepts after `withSource()`.

## Extends

- [`INativeRandomSource`](INativeRandomSource.md)

## Properties

### \[nativeSource\]

> `readonly` **\[nativeSource\]**: `true`

Type-only mark: never set at runtime.

#### Inherited from

[`INativeRandomSource`](INativeRandomSource.md).[`[nativeSource]`](INativeRandomSource.md#nativesource)

***

### name

> `readonly` **name**: `"crypto"`

The source's name, for logs and error messages.

#### Overrides

[`INativeRandomSource`](INativeRandomSource.md).[`name`](INativeRandomSource.md#name)
