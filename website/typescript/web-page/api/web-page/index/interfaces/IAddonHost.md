[@solidora/web-page](../../index.md) / [index](../index.md) / IAddonHost

# Interface: IAddonHost

What an addon gets of a provider. `mode` says which builder made it: `"native"` or `"manual"`.

## Extended by

- [`IManualAddonHost`](../../deterministic/interfaces/IManualAddonHost.md)
- [`INativeAddonHost`](INativeAddonHost.md)

## Properties

### document

> `readonly` **document**: [`IDomDocument`](IDomDocument.md)

The document that the page is built on: the browser's own one in native mode, and one in memory in
manual mode, which only has what this type says.

***

### isWaiting

> `readonly` **isWaiting**: (`dom`) => `boolean`

Whether `dom` is in a version that `prepareSwap()` made and that isn't shown yet, or that was just
replaced: `page.getAll()` leaves it out, and so should an addon.

#### Parameters

##### dom

[`IDomElement`](IDomElement.md)

#### Returns

`boolean`

***

### mode

> `readonly` **mode**: `"manual"` \| `"native"`

***

### page

> `readonly` **page**: [`IWebPageProvider`](IWebPageProvider.md)

The page that the addon adds to.
