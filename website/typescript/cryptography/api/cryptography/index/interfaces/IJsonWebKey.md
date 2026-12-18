[@solidora/cryptography](../../index.md) / [index](../index.md) / IJsonWebKey

# Interface: IJsonWebKey

A JSON Web Key, as WebCrypto imports and exports it.

## Indexable

> \[`member`: `string`\]: `unknown`

Any other JWK member.

## Properties

### alg?

> `optional` **alg?**: `string`

Algorithm name; imports accept a missing one, exports always write it.

***

### crv?

> `optional` **crv?**: `string`

Curve of an `EC` or `OKP` key.

***

### kty?

> `optional` **kty?**: `string`

Key type: `"oct"`, `"EC"` or `"OKP"`.
