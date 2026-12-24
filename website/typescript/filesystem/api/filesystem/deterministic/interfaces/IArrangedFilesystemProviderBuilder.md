[@solidora/filesystem](../../index.md) / [deterministic](../index.md) / IArrangedFilesystemProviderBuilder

# Interface: IArrangedFilesystemProviderBuilder

Builds an arranged filesystem provider.

## Methods

### create()

> **create**(): [`IFilesystemProvider`](../../index/interfaces/IFilesystemProvider.md)

Builds a filesystem provider that starts from the declared entries: providers share nothing.

#### Returns

[`IFilesystemProvider`](../../index/interfaces/IFilesystemProvider.md)

#### Throws

If a starting directory is missing, and may not be created.

#### Throws

If initial entries contradict each other, e.g. a path is declared twice.
