[@solidora/identifier](../../index.md) / [deterministic](../index.md) / IArrangedIdentifierOptions

# Interface: IArrangedIdentifierOptions\<TDeclared\>

`asArranged()`'s options: `TDeclared` are the kinds declared so far, none at first.

## Type Parameters

### TDeclared

`TDeclared` *extends* [`IdentifierKind`](../../index/type-aliases/IdentifierKind.md) = `never`

## Properties

### \[declaredKinds\]?

> `readonly` `optional` **\[declaredKinds\]?**: `TDeclared`

Type-only mark: never set at runtime.

## Methods

### withFixed()

> **withFixed**\<`K`\>(`kind`, `id`): `IArrangedIdentifierOptions`\<`TDeclared` \| `K`\>

Returns `id` for every `kind` id: a one-item sequence that repeats its last value. `id` is
taken as is, with no format check. Per kind, the last declaration wins.

#### Type Parameters

##### K

`K` *extends* keyof [`IdentifierKinds`](../../index/interfaces/IdentifierKinds.md)

#### Parameters

##### kind

`K`

##### id

`string`

#### Returns

`IArrangedIdentifierOptions`\<`TDeclared` \| `K`\>

#### Throws

If `kind` is not a kind of identifier, or `id` is not a string.

***

### withSequence()

> **withSequence**\<`K`\>(`kind`, `ids`, `options?`): `IArrangedIdentifierOptions`\<`TDeclared` \| `K`\>

Returns `ids` in order for `kind` ids, then does what `whenExhausted` says (`"throw"` by
default). The array is copied; ids are taken as is, with no format check. Per kind, the last
declaration wins.

#### Type Parameters

##### K

`K` *extends* keyof [`IdentifierKinds`](../../index/interfaces/IdentifierKinds.md)

#### Parameters

##### kind

`K`

##### ids

readonly `string`[]

##### options?

`any`

#### Returns

`IArrangedIdentifierOptions`\<`TDeclared` \| `K`\>

#### Throws

If `kind` is not a kind of identifier, `ids` is not an array of strings,
or `options` is invalid.

#### Throws

If `ids` is empty and `whenExhausted` is `"cycle"` or `"repeatLast"`.
