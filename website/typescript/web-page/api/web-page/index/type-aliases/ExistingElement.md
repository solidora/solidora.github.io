[@solidora/web-page](../../index.md) / [index](../index.md) / ExistingElement

# Type Alias: ExistingElement

> **ExistingElement** = `Pick`\<[`IElement`](../interfaces/IElement.md), `"prepareSwap"`\>

An element of the page. It is only a part of `IElement`: with all of it, TypeScript would not find
the types of the handlers of a declaration.
