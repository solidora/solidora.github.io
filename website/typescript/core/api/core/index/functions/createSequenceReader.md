[@solidora/core](../../index.md) / [index](../index.md) / createSequenceReader

# Function: createSequenceReader()

> **createSequenceReader**\<`T`\>(`roleName`, `declaration`): [`ISequenceReader`](../interfaces/ISequenceReader.md)\<`T`\>

Creates a reader at the first value of `declaration`. The reader kind is chosen here, once,
so reads never check `whenExhausted` again. Each reader keeps its own position.

## Type Parameters

### T

`T`

## Parameters

### roleName

`string`

What the sequence declares, named in error texts, e.g. `"nonce"`.

### declaration

[`ISequenceDeclaration`](../interfaces/ISequenceDeclaration.md)\<`T`\>

## Returns

[`ISequenceReader`](../interfaces/ISequenceReader.md)\<`T`\>

## Throws

If `whenExhausted` is not a sequence exhaustion behavior.

## Throws

If `values` is empty and `whenExhausted` is `"cycle"` or `"repeatLast"`.
