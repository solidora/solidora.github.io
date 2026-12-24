[@solidora/filesystem](../../index.md) / [index](../index.md) / IFileStreamer

# Interface: IFileStreamer\<TFormat\>

Reads files piece by piece as the formats `TFormat`, for files too large for memory: the narrow
role code depends on, e.g. `IFileStreamer<"lines">`.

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

### stream

> `readonly` **stream**: \<`F`\>(`path`, ...`options`) => `AsyncIterable`\<[`FileStreamFormats`](FileStreamFormats.md)\[`F`\]\>

Reads a file piece by piece: `for await (const text of file.stream(path))`. The file is opened
when the loop starts and closed when it ends, even early; the loop throws a `FilesystemError`
if the file can't be read. `stream(path)` is short for `stream(path, { as: "text" })`.

#### Type Parameters

##### F

`F` *extends* keyof [`FileStreamFormats`](FileStreamFormats.md) = `TFormat` & `"text"`

#### Parameters

##### path

`string`

##### options

...\[`F`\] *extends* \[`never`\] ? \[`options`: [`IFileStreamOptions`](IFileStreamOptions.md)\<`TFormat`\>\] : \[`F`\] *extends* \[`"text"`\] ? \[`options?`: `Partial`\<[`IFileStreamOptions`](IFileStreamOptions.md)\<`F`\>\>\] : \[`options`: [`IFileStreamOptions`](IFileStreamOptions.md)\<`F`\>\]

#### Returns

`AsyncIterable`\<[`FileStreamFormats`](FileStreamFormats.md)\[`F`\]\>
