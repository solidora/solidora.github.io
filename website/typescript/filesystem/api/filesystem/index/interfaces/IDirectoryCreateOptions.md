[@solidora/filesystem](../../index.md) / [index](../index.md) / IDirectoryCreateOptions

# Interface: IDirectoryCreateOptions

Options of a directory's `create`.

## Properties

### whenExists?

> `readonly` `optional` **whenExists?**: `"throw"` \| `"keep"`

What to do when something exists at `path`: `"throw"` a `FilesystemError` whose reason is
`"alreadyExists"` (default), or `"keep"` an existing directory as it is. A file always throws.

***

### withAncestors?

> `readonly` `optional` **withAncestors?**: `boolean`

Also creates the missing directories above it. Default `false`.
