[@solidora/process](../../index.md) / [index](../index.md) / ICurrentProcessInput

# Interface: ICurrentProcessInput

What our program reads. What was read is not given again: each read goes on after the previous
one, which must be over.

## Properties

### read

> `readonly` **read**: \<`TFormat`\>(`options?`) => `Promise`\<[`ProcessFormats`](ProcessFormats.md)\[`TFormat`\]\>

Reads everything that is left, until the end of the input.

#### Type Parameters

##### TFormat

`TFormat` *extends* keyof [`ProcessFormats`](ProcessFormats.md) = `"text"`

#### Parameters

##### options?

[`IReadOptions`](IReadOptions.md)\<`TFormat`\>

#### Returns

`Promise`\<[`ProcessFormats`](ProcessFormats.md)\[`TFormat`\]\>

***

### streamRead

> `readonly` **streamRead**: \<`TFormat`\>(`options?`) => [`IDisposableStream`](IDisposableStream.md)\<[`ProcessStreamFormats`](ProcessStreamFormats.md)\[`TFormat`\]\>

Reads piece by piece, as they come: `for await (const line of input.streamRead({ as: "lines" }))`.
After a loop left early, the next read starts at the next piece, or at the next line.

#### Type Parameters

##### TFormat

`TFormat` *extends* keyof [`ProcessStreamFormats`](ProcessStreamFormats.md) = `"text"`

#### Parameters

##### options?

[`IStreamReadOptions`](IStreamReadOptions.md)\<`TFormat`\>

#### Returns

[`IDisposableStream`](IDisposableStream.md)\<[`ProcessStreamFormats`](ProcessStreamFormats.md)\[`TFormat`\]\>
