[@solidora/filesystem](../../index.md) / [index](../index.md) / IFileReader

# Interface: IFileReader\<TFormat\>

Reads whole files as the formats `TFormat`: the narrow role code depends on, e.g.
`IFileReader<"text">`.

## Extended by

- [`IFileOperations`](IFileOperations.md)

## Type Parameters

### TFormat

`TFormat` *extends* [`FileFormat`](../type-aliases/FileFormat.md) = [`FileFormat`](../type-aliases/FileFormat.md)

## Properties

### \[readFormats\]?

> `readonly` `optional` **\[readFormats\]?**: (`format`) => `void`

Type-only mark: never set at runtime. Keeps a reader of other formats from passing for this one.

#### Parameters

##### format

`TFormat`

#### Returns

`void`

***

### read

> `readonly` **read**: \<`F`\>(`path`, ...`options`) => `Promise`\<[`FileFormats`](FileFormats.md)\[`F`\]\>

Reads a whole file. `read(path)` is short for `read(path, { as: "text" })`.

#### Type Parameters

##### F

`F` *extends* keyof [`FileFormats`](FileFormats.md) = `TFormat` & `"text"`

#### Parameters

##### path

`string`

##### options

...\[`F`\] *extends* \[`never`\] ? \[`options`: [`IFileReadOptions`](IFileReadOptions.md)\<`TFormat`\>\] : \[`F`\] *extends* \[`"text"`\] ? \[`options?`: `Partial`\<[`IFileReadOptions`](IFileReadOptions.md)\<`F`\>\>\] : \[`options`: [`IFileReadOptions`](IFileReadOptions.md)\<`F`\>\]

#### Returns

`Promise`\<[`FileFormats`](FileFormats.md)\[`F`\]\>

#### Throws

If the file can't be read.
