[@solidora/web-page](../../index.md) / [deterministic](../index.md) / IManualAddonHost

# Interface: IManualAddonHost

What an addon gets of a manual provider.

## Extends

- [`IAddonHost`](../../index/interfaces/IAddonHost.md)

## Properties

### document

> `readonly` **document**: [`IDomDocument`](../../index/interfaces/IDomDocument.md)

The document that the page is built on: the browser's own one in native mode, and one in memory in
manual mode, which only has what this type says.

#### Inherited from

[`IAddonHost`](../../index/interfaces/IAddonHost.md).[`document`](../../index/interfaces/IAddonHost.md#document)

***

### isWaiting

> `readonly` **isWaiting**: (`dom`) => `boolean`

Whether `dom` is in a version that `prepareSwap()` made and that isn't shown yet, or that was just
replaced: `page.getAll()` leaves it out, and so should an addon.

#### Parameters

##### dom

[`IDomElement`](../../index/interfaces/IDomElement.md)

#### Returns

`boolean`

#### Inherited from

[`IAddonHost`](../../index/interfaces/IAddonHost.md).[`isWaiting`](../../index/interfaces/IAddonHost.md#iswaiting)

***

### mode

> `readonly` **mode**: `"manual"`

#### Overrides

[`IAddonHost`](../../index/interfaces/IAddonHost.md).[`mode`](../../index/interfaces/IAddonHost.md#mode)

***

### page

> `readonly` **page**: [`IManualWebPageProvider`](IManualWebPageProvider.md)

The page that the addon adds to.

#### Overrides

[`IAddonHost`](../../index/interfaces/IAddonHost.md).[`page`](../../index/interfaces/IAddonHost.md#page)
