[@solidora/process](../../index.md) / [index](../index.md) / ProcessErrorReason

# Type Alias: ProcessErrorReason

> **ProcessErrorReason** = `"programNotFound"` \| `"currentDirectoryNotFound"` \| `"permissionDenied"` \| `"fileNotFound"` \| `"fileAlreadyExists"` \| `"other"`

Why a program couldn't be started. `"fileNotFound"` is an input's `path`, or the directory of an
output's, `"fileAlreadyExists"` is an output's `path`, and `"other"` stands for any system error
without a reason of its own: see the error's `cause`.
