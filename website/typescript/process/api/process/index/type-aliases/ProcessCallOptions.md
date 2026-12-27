[@solidora/process](../../index.md) / [index](../index.md) / ProcessCallOptions

# Type Alias: ProcessCallOptions\<TOptions\>

> **ProcessCallOptions**\<`TOptions`\> = `Omit`\<`TOptions`, keyof [`ProcessConfiguration`](ProcessConfiguration.md)\> & `object`

What each call of an `IProcessProvider` can still choose. An array has none of these options, so
TypeScript would accept one without `length`: the arguments are already known.

## Type Parameters

### TOptions

`TOptions` *extends* [`IProcessOptions`](../interfaces/IProcessOptions.md)

## Type Declaration

### length?

> `readonly` `optional` **length?**: `never`

Refuses an array.
