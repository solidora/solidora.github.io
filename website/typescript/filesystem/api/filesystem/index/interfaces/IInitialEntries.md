[@solidora/filesystem](../../index.md) / [index](../index.md) / IInitialEntries

# Interface: IInitialEntries\<TFile, TDirectory\>

Declares the files and directories of one directory. Missing ancestors are created, and declaring
a path twice throws. Each mode sets what a file and a directory accept; a function typed
`(entries: IInitialEntries) => IInitialEntries` declares entries for both modes.

## Type Parameters

### TFile

`TFile` *extends* [`IInitialFile`](IInitialFile.md) = [`IInitialFile`](IInitialFile.md)

### TDirectory

`TDirectory` *extends* [`IInitialDirectory`](IInitialDirectory.md) = [`IInitialDirectory`](IInitialDirectory.md)

## Methods

### withDirectory()

> **withDirectory**(`directory`, `configure?`): `IInitialEntries`\<`TFile`, `TDirectory`\>

Declares a directory, and with `configure` its own entries, e.g.
`(entries) => entries.withFile({ path: "a.txt", content: "a" })`.

#### Parameters

##### directory

`TDirectory`

##### configure?

(`entries`) => `IInitialEntries`\<`TFile`, `TDirectory`\>

#### Returns

`IInitialEntries`\<`TFile`, `TDirectory`\>

#### Throws

If `directory` is invalid, or `configure` is not a function returning the
entries it was given.

***

### withFile()

> **withFile**(`file`): `IInitialEntries`\<`TFile`, `TDirectory`\>

Declares a file.

#### Parameters

##### file

`TFile`

#### Returns

`IInitialEntries`\<`TFile`, `TDirectory`\>

#### Throws

If `file` is invalid, e.g. its path is absolute or leaves the directory.
