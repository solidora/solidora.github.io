[@solidora/core](../../index.md) / [index](../index.md) / declareSequence

# Function: declareSequence()

> **declareSequence**\<`T`\>(`roleName`, `values`, `options?`): [`ISequenceDeclaration`](../interfaces/ISequenceDeclaration.md)\<`T`\>

Validates a sequence, as a `with<Role>Sequence()` builder method receives it, and freezes a
copy of its array: changing the array afterwards changes nothing. The values themselves are
not copied.

## Type Parameters

### T

`T`

## Parameters

### roleName

`string`

What the sequence declares, named in error texts, e.g. `"nonce"`.

### values

readonly `T`[]

### options?

[`ISequenceOptions`](../interfaces/ISequenceOptions.md)

## Returns

[`ISequenceDeclaration`](../interfaces/ISequenceDeclaration.md)\<`T`\>

## Throws

If `values` is not an array, `options` is not an object or
  `whenExhausted` is not a sequence exhaustion behavior.

## Throws

If `values` is empty and `whenExhausted` is `"cycle"` or `"repeatLast"`.
