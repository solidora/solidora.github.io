[@solidora/core](../../index.md) / [index](../index.md) / ISequenceDeclaration

# Interface: ISequenceDeclaration\<T\>

A validated sequence: frozen, plain data that any number of readers can share.

## Type Parameters

### T

`T`

## Properties

### values

> `readonly` **values**: readonly `T`[]

The values, in reading order.

***

### whenExhausted

> `readonly` **whenExhausted**: [`SequenceExhaustionBehavior`](../type-aliases/SequenceExhaustionBehavior.md)

What a reader does once each value was read.
