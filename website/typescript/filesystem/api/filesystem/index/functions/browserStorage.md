[@solidora/filesystem](../../index.md) / [index](../index.md) / browserStorage

# Function: browserStorage()

> **browserStorage**(): [`IBrowserStorage`](../interfaces/IBrowserStorage.md)

Keeps files in the browser from one visit to the next:
`(native) => native.withStorage(browserStorage())`. They are in the private file system of the
page's origin, which all its pages and workers share. Paths use "/", and relative ones start from
`/`.

## Returns

[`IBrowserStorage`](../interfaces/IBrowserStorage.md)
