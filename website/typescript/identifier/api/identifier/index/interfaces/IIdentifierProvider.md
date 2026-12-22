[@solidora/identifier](../../index.md) / [index](../index.md) / IIdentifierProvider

# Interface: IIdentifierProvider\<TKind\>

An identifier provider offering the kinds `TKind`: every role, today only
`IIdentifierGenerator`.

## Extends

- [`IIdentifierGenerator`](IIdentifierGenerator.md)\<`TKind`\>

## Type Parameters

### TKind

`TKind` *extends* [`IdentifierKind`](../type-aliases/IdentifierKind.md) = [`IdentifierKind`](../type-aliases/IdentifierKind.md)

## Properties

### \[offeredKinds\]?

> `readonly` `optional` **\[offeredKinds\]?**: (`kind`) => `void`

Type-only mark: never set at runtime. Keeps a provider of other kinds from passing for this
one, while a provider of more kinds still does.

#### Parameters

##### kind

`TKind`

#### Returns

`void`

#### Inherited from

[`IIdentifierGenerator`](IIdentifierGenerator.md).[`[offeredKinds]`](IIdentifierGenerator.md#offeredkinds)

***

### generate

> `readonly` **generate**: \<`K`\>(`kind`, ...`options`) => [`IdentifierKinds`](IdentifierKinds.md)\[`K`\]\[`"id"`\]

Generates an identifier of `kind`. From one provider, `"uuid7"`, `"ulid"` and
`"timestampSequenceId"` ids sort in creation order, even when the clock goes back.

#### Type Parameters

##### K

`K` *extends* keyof [`IdentifierKinds`](IdentifierKinds.md)

#### Parameters

##### kind

`K`

##### options

...[`IdentifierKinds`](IdentifierKinds.md)\[`K`\]\[`"options"`\]

#### Returns

[`IdentifierKinds`](IdentifierKinds.md)\[`K`\]\[`"id"`\]

#### Throws

If this provider does not offer `kind`, or `options` is not an object.

#### Throws

If an option is invalid, the clock returns no valid timestamp, a
declared sequence is exhausted, or a millisecond overflows with
`withMillisecondOverflow("throw")`.

#### Inherited from

[`IIdentifierGenerator`](IIdentifierGenerator.md).[`generate`](IIdentifierGenerator.md#generate)
