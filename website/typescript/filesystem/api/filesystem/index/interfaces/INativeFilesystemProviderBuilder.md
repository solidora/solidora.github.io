[@solidora/filesystem](../../index.md) / [index](../index.md) / INativeFilesystemProviderBuilder

# Interface: INativeFilesystemProviderBuilder

Builds a native filesystem provider.

## Methods

### create()

> **create**(): [`IFilesystemProvider`](IFilesystemProvider.md)

Builds the filesystem provider, after writing the initial entries to the disk, if any. If
writing one fails, those already written stay.

#### Returns

[`IFilesystemProvider`](IFilesystemProvider.md)

#### Throws

If the initial entries can't be written.

#### Throws

If initial entries contradict each other, e.g. a path is declared twice,
or the runtime has no `node:fs`, as browsers.
