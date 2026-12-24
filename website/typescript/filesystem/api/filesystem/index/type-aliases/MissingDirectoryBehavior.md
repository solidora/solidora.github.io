[@solidora/filesystem](../../index.md) / [index](../index.md) / MissingDirectoryBehavior

# Type Alias: MissingDirectoryBehavior

> **MissingDirectoryBehavior** = `"createWithAncestors"` \| `"create"` \| `"throw"`

What to do when the starting directory doesn't exist yet: `"createWithAncestors"` also creates its
missing ancestors, `"create"` creates it alone and throws if its parent is missing, `"throw"`
creates nothing and throws. What earlier `withInitialEntriesFor()` calls declare exists.
