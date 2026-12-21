[@solidora/random](../../index.md) / [index](../index.md) / IBestEffortRandomSource

# Interface: IBestEffortRandomSource

`bestEffortRandomSource`: may fall back to `Math.random`, so never secure.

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

> `readonly` **name**: `"bestEffort"`

The source's name, for logs and error messages.

#### Overrides

[`INativeRandomSource`](INativeRandomSource.md).[`name`](INativeRandomSource.md#name)
