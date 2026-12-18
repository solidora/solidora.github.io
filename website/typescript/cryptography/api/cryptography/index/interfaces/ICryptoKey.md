[@solidora/cryptography](../../index.md) / [index](../index.md) / ICryptoKey

# Interface: ICryptoKey

The parts of a WebCrypto `CryptoKey` this library relies on. Every key it hands out is a real
`CryptoKey`; this shape keeps the published types free of the DOM library.

## Properties

### algorithm

> `readonly` **algorithm**: `object`

The WebCrypto algorithm the key belongs to.

#### name

> `readonly` **name**: `string`

***

### extractable

> `readonly` **extractable**: `boolean`

Whether WebCrypto lets the key material be exported.

***

### type

> `readonly` **type**: `string`

`"secret"`, `"private"` or `"public"`.

***

### usages

> `readonly` **usages**: readonly `string`[]

The operations the key may be used for.
