[@solidora/process](../../index.md) / [index](../index.md) / OneOf

# Type Alias: OneOf\<T, TKeys\>

> **OneOf**\<`T`, `TKeys`\> = `T` *extends* `unknown` ? `T` & `{ readonly [K in Exclude<TKeys, keyof T>]?: never }` : `never`

Exactly one of the types of the union `T`: the keys of the others are refused.

## Type Parameters

### T

`T`

### TKeys

`TKeys` *extends* `PropertyKey` = `T` *extends* `unknown` ? keyof `T` : `never`
