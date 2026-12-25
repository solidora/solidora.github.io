[@solidora/process](../../index.md) / [index](../index.md) / Exactly

# Type Alias: Exactly\<TOptions, TAllowed\>

> **Exactly**\<`TOptions`, `TAllowed`\> = `TOptions` & `{ readonly [K in Exclude<keyof TOptions, keyof TAllowed>]: never }`

`TOptions`, without the keys `TAllowed` doesn't have: a type parameter alone accepts them.

## Type Parameters

### TOptions

`TOptions`

### TAllowed

`TAllowed`
