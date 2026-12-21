[@solidora/core](../../index.md) / [index](../index.md) / ISequenceReader

# Interface: ISequenceReader\<T\>

Hands out a sequence's values, one per read.

## Type Parameters

### T

`T`

## Methods

### readNext()

> **readNext**(): `T`

Returns the next value. Once each value was read, `"repeatLast"` returns the last value
itself again, so a caller can tell a repeat by identity.

#### Returns

`T`

#### Throws

On a read past the last value when `whenExhausted` is `"throw"`.
