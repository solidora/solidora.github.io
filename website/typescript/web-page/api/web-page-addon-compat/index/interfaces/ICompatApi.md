[@solidora/web-page-addon-compat](../../index.md) / [index](../index.md) / ICompatApi

# Interface: ICompatApi

What the compat addon has: the browser's globals, under their own names.

## Properties

### document

> `readonly` **document**: `Document`

The page, as a `document`. It works with `@solidora/web-page` in both modes, and gives the
browser's own elements and events in native mode, or those in memory in tests. What it doesn't
have yet throws an error that says so.
