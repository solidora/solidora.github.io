[@solidora/web-page](../../index.md) / [index](../index.md) / INativeAddonHost

# Interface: INativeAddonHost

[IAddonHost](IAddonHost.md) of a native provider.

## Extends

- [`IAddonHost`](IAddonHost.md)

## Properties

### document

> `readonly` **document**: [`IDomDocument`](IDomDocument.md)

The document that the page is built on: the browser's own one in native mode, and one in memory in
manual mode, which only has what this type says.

#### Inherited from

[`IAddonHost`](IAddonHost.md).[`document`](IAddonHost.md#document)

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

#### Inherited from

[`IAddonHost`](IAddonHost.md).[`isWaiting`](IAddonHost.md#iswaiting)

***

### mode

> `readonly` **mode**: `"native"`

#### Overrides

[`IAddonHost`](IAddonHost.md).[`mode`](IAddonHost.md#mode)

***

### page

> `readonly` **page**: [`IWebPageProvider`](IWebPageProvider.md)

The page that the addon adds to.

#### Inherited from

[`IAddonHost`](IAddonHost.md).[`page`](IAddonHost.md#page)
