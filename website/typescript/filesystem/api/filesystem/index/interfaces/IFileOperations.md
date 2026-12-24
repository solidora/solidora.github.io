[@solidora/filesystem](../../index.md) / [index](../index.md) / IFileOperations

# Interface: IFileOperations

Every operation that only makes sense on a file.

## Extends

- [`IFileReader`](IFileReader.md)
- [`IFileStreamer`](IFileStreamer.md)
- [`IFileWriter`](IFileWriter.md)

## Properties

### \[readFormats\]?

> `readonly` `optional` **\[readFormats\]?**: (`format`) => `void`

Type-only mark: never set at runtime. Keeps a reader of other formats from passing for this one.

#### Parameters

##### format

keyof [`FileFormats`](FileFormats.md)

#### Returns

`void`

#### Inherited from

[`IFileReader`](IFileReader.md).[`[readFormats]`](IFileReader.md#readformats)

***

### \[streamFormats\]?

> `readonly` `optional` **\[streamFormats\]?**: (`format`) => `void`

Type-only mark: never set at runtime. Keeps a streamer of other formats from passing for this one.

#### Parameters

##### format

keyof [`FileStreamFormats`](FileStreamFormats.md)

#### Returns

`void`

#### Inherited from

[`IFileStreamer`](IFileStreamer.md).[`[streamFormats]`](IFileStreamer.md#streamformats)

***

### read

> `readonly` **read**: \<`F`\>(`path`, ...`options`) => `Promise`\<[`FileFormats`](FileFormats.md)\[`F`\]\>

Reads a whole file. `read(path)` is short for `read(path, { as: "text" })`.

#### Type Parameters

##### F

`F` *extends* keyof [`FileFormats`](FileFormats.md) = `"text"`

#### Parameters

##### path

`string`

##### options

...\[`F`\] *extends* \[`never`\] ? \[`options`: [`IFileReadOptions`](IFileReadOptions.md)\<keyof [`FileFormats`](FileFormats.md)\>\] : \[`F`\] *extends* \[`"text"`\] ? \[`options?`: `Partial`\<[`IFileReadOptions`](IFileReadOptions.md)\<`F`\>\>\] : \[`options`: [`IFileReadOptions`](IFileReadOptions.md)\<`F`\>\]

#### Returns

`Promise`\<[`FileFormats`](FileFormats.md)\[`F`\]\>

#### Throws

If the file can't be read.

#### Inherited from

[`IFileReader`](IFileReader.md).[`read`](IFileReader.md#read)

***

### stream

> `readonly` **stream**: \<`F`\>(`path`, ...`options`) => `AsyncIterable`\<[`FileStreamFormats`](FileStreamFormats.md)\[`F`\]\>

Reads a file piece by piece: `for await (const text of file.stream(path))`. The file is opened
when the loop starts and closed when it ends, even early; the loop throws a `FilesystemError`
if the file can't be read. `stream(path)` is short for `stream(path, { as: "text" })`.

#### Type Parameters

##### F

`F` *extends* keyof [`FileStreamFormats`](FileStreamFormats.md) = `"text"`

#### Parameters

##### path

`string`

##### options

...\[`F`\] *extends* \[`never`\] ? \[`options`: [`IFileStreamOptions`](IFileStreamOptions.md)\<keyof [`FileStreamFormats`](FileStreamFormats.md)\>\] : \[`F`\] *extends* \[`"text"`\] ? \[`options?`: `Partial`\<[`IFileStreamOptions`](IFileStreamOptions.md)\<`F`\>\>\] : \[`options`: [`IFileStreamOptions`](IFileStreamOptions.md)\<`F`\>\]

#### Returns

`AsyncIterable`\<[`FileStreamFormats`](FileStreamFormats.md)\[`F`\]\>

#### Inherited from

[`IFileStreamer`](IFileStreamer.md).[`stream`](IFileStreamer.md#stream)

***

### write

> `readonly` **write**: (`path`, `content`, `options?`) => `Promise`\<`void`\>

Writes text as UTF-8, or bytes as they are, creating the file if needed. An existing file is
appended to unless `whenExists` says otherwise. If `content` stops with an error, that error
is thrown as is, and the pieces already written stay.

#### Parameters

##### path

`string`

##### content

[`FileContent`](../type-aliases/FileContent.md)

##### options?

[`IFileWriteOptions`](IFileWriteOptions.md)

#### Returns

`Promise`\<`void`\>

#### Throws

If the file can't be written, e.g. its directory doesn't exist.

#### Inherited from

[`IFileWriter`](IFileWriter.md).[`write`](IFileWriter.md#write)
