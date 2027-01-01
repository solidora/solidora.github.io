[@solidora/web-page](../../index.md) / [index](../index.md) / CustomAttributeName

# Type Alias: CustomAttributeName

> **CustomAttributeName** = `` `${Exclude<Letter, "a">}${string}-${string}` `` \| `` `a-${string}` `` \| `` `a${Not<"r">}${string}-${string}` `` \| `` `ar-${string}` `` \| `` `ar${Not<"i">}${string}-${string}` `` \| `` `ari-${string}` `` \| `` `ari${Not<"a">}${string}-${string}` `` \| \`aria$\{Letter \| Digit\}$\{string\}-$\{string\}\`

The name of an attribute of yours: it has a dash, e.g. `"data-task"`. Those that start with "aria-"
are not yours: TypeScript knows them.
