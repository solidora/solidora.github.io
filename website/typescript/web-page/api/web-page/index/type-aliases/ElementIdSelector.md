[@solidora/web-page](../../index.md) / [index](../index.md) / ElementIdSelector

# Type Alias: ElementIdSelector\<S\>

> **ElementIdSelector**\<`S`\> = `IsIdSelector`\<`S`\> *extends* `true` ? `S` : `` `Not a kind and an id such as "input#name": ${S}` ``

`S` itself when it is a kind and an id, e.g. `"input#name"`, or with the type of an input, e.g.
`"input#age[type='number']"`. Anything else is an error of TypeScript that shows it.

## Type Parameters

### S

`S` *extends* `string`
