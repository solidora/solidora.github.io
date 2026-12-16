[@solidora/random](../../index.md) / [deterministic](../index.md) / IPseudoRandomAlgorithm

# Interface: IPseudoRandomAlgorithm

A seeded pseudorandom number generator.

## Properties

### name

> `readonly` **name**: `string`

The algorithm name.

## Methods

### create()

> **create**(`seed`): () => `number`

Starts a generator.

#### Parameters

##### seed

`number`

A 32-bit unsigned integer.

#### Returns

A function returning the next 32-bit unsigned integer.

() => `number`
