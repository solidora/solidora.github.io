[@solidora/filesystem](../../index.md) / [index](../index.md) / IEntryRemoveOptions

# Interface: IEntryRemoveOptions

Options of `remove`.

## Properties

### whenMissing?

> `readonly` `optional` **whenMissing?**: `"throw"` \| `"ignore"`

What to do when there is nothing at `path`: `"throw"` a `FilesystemError` whose reason is
`"notFound"` (default), or `"ignore"` it.

***

### withDescendants?

> `readonly` `optional` **withDescendants?**: `boolean`

Removes a directory with everything inside it, at any depth: required for one that is not
empty. Default `false`.
