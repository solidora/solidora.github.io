[@solidora/web-page](../../index.md) / [index](../index.md) / SelectedKind

# Type Alias: SelectedKind\<S\>

> **SelectedKind**\<`S`\> = `Extract`\<`LastKindsOf`\<`WithoutValues`\<`S`, [`InputType`](InputType.md)\>\>, [`ElementKind`](ElementKind.md) \| [`TypedInput`](TypedInput.md)\>

The kind of what a selector finds: that of its last part, with the type of an input if it says it.
A list can find several kinds.

## Type Parameters

### S

`S` *extends* `string`
