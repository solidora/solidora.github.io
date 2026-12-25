[@solidora/process](../../index.md) / [index](../index.md) / Collected

# Type Alias: Collected\<TOptions, TName, T\>

> **Collected**\<`TOptions`, `TName`, `T`\> = `TOptions` *extends* `{ readonly [N in TName]: ProcessOutput }` ? `unknown` : `TName` *extends* keyof `TOptions` ? `{ readonly [N in TName]?: T }` : `{ readonly [N in TName]: T }`

`TName`, unless `TOptions` sends it elsewhere. Optional when the type of the options doesn't
tell.

## Type Parameters

### TOptions

`TOptions`

### TName

`TName` *extends* `string`

### T

`T`
