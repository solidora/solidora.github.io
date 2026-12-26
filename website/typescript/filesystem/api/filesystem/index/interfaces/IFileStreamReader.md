[@solidora/filesystem](../../index.md) / [index](../index.md) / IFileStreamReader

# Interface: IFileStreamReader\<TFormat\>

Reads files piece by piece as the formats `TFormat`, for files too large for memory: the narrow
role code depends on, e.g. `IFileStreamReader<"lines">`.

## Extended by

- [`IFileOperations`](IFileOperations.md)

## Type Parameters

### TFormat

`TFormat` *extends* [`FileStreamFormat`](../type-aliases/FileStreamFormat.md) = [`FileStreamFormat`](../type-aliases/FileStreamFormat.md)

## Properties

### \[streamFormats\]?

> `readonly` `optional` **\[streamFormats\]?**: (`format`) => `void`

Type-only mark: never set at runtime. Keeps a streamer of other formats from passing for this one.

#### Parameters

##### format

`TFormat`

#### Returns

`void`

***

### streamRead

> `readonly` **streamRead**: \<`F`\>(`path`, ...`options`) => [`IDisposableStream`](IDisposableStream.md)\<[`FileStreamFormats`](FileStreamFormats.md)\[`F`\]\>

Reads a file piece by piece: `for await (const text of file.streamRead(path))`. The file is
opened when the loop starts and closed when it ends, even early; the loop throws a
`FilesystemError` if the file can't be read. `streamRead(path)` is short for
`streamRead(path, { as: "text" })`.

#### Type Parameters

##### F

`F` *extends* keyof [`FileStreamFormats`](FileStreamFormats.md) = `TFormat` & `"text"`

#### Parameters

##### path

`string`

##### options

...\[`F`\] *extends* \[`never`\] ? \[`options`: [`IFileStreamReadOptions`](IFileStreamReadOptions.md)\<`TFormat`\>\] : \[`F`\] *extends* \[`"text"`\] ? \[`options?`: `Partial`\<[`IFileStreamReadOptions`](IFileStreamReadOptions.md)\<`F`\>\>\] : \[`options`: [`IFileStreamReadOptions`](IFileStreamReadOptions.md)\<`F`\>\]

#### Returns

[`IDisposableStream`](IDisposableStream.md)\<[`FileStreamFormats`](FileStreamFormats.md)\[`F`\]\>
