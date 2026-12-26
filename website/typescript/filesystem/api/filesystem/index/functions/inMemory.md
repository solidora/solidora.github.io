[@solidora/filesystem](../../index.md) / [index](../index.md) / inMemory

# Function: inMemory()

> **inMemory**(): [`IMemoryStorage`](../interfaces/IMemoryStorage.md)

Keeps files in memory, for as long as the provider is used:
`(native) => native.withStorage(inMemory())`. Each `create()` starts from the initial entries
alone, so `withExistingEntries()` changes nothing. Paths use "/" on every system, and relative
ones start from `/`.

## Returns

[`IMemoryStorage`](../interfaces/IMemoryStorage.md)
