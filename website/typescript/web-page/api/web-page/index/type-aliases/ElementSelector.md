[@solidora/web-page](../../index.md) / [index](../index.md) / ElementSelector

# Type Alias: ElementSelector\<S\>

> **ElementSelector**\<`S`\> = `AreParts`\<`WithoutValues`\<`S`\>\> *extends* `true` ? `S` : `` `Not a selector such as "ul#tasks > li.done": ${S}` ``

`S` itself when it is one of the CSS selectors that a page knows, e.g. `"ul#tasks > li.done"`.
Anything else is an error of TypeScript that shows it.

Each part is a kind, then an id, classes, attributes and `:not()` if needed, in this order. A space means
"inside", `" > "` "directly inside", and `", "` separates several selectors.

## Type Parameters

### S

`S` *extends* `string`
