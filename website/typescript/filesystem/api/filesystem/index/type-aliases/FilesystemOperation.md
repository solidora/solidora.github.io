[@solidora/filesystem](../../index.md) / [index](../index.md) / FilesystemOperation

# Type Alias: FilesystemOperation

> **FilesystemOperation** = `` { [F in keyof IFilesystemProvider]: `${F}.${keyof IFilesystemProvider[F] & string}` } ``\[keyof [`IFilesystemProvider`](../interfaces/IFilesystemProvider.md)\]

An operation by its full name, e.g. `"file.write"` or `"entry.remove"`.
