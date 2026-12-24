[@solidora/filesystem](../../index.md) / [index](../index.md) / FilesystemErrorReason

# Type Alias: FilesystemErrorReason

> **FilesystemErrorReason** = `"notFound"` \| `"alreadyExists"` \| `"notAFile"` \| `"notADirectory"` \| `"notEmpty"` \| `"permissionDenied"` \| `"noSpace"` \| `"other"`

Why an operation failed. `"notAFile"` and `"notADirectory"` name what was expected, and
`"other"` stands for any system error without a reason of its own: see the error's `cause`.
