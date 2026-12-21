[@solidora/random](../../index.md) / [deterministic](../index.md) / ISeedDrivenRandomOptions

# Interface: ISeedDrivenRandomOptions

`asDrivenBy()` once `withSeed()` was called: complete.

## Properties

### \[driveState\]?

> `readonly` `optional` **\[driveState\]?**: `"seed"`

Type-only mark: never set at runtime.

## Methods

### withAlgorithm()

> **withAlgorithm**(`algorithm`): `ISeedDrivenRandomOptions`

Sets the pseudorandom algorithm, `sfc32PseudoRandomAlgorithm` by default. Needs a seed too.

#### Parameters

##### algorithm

[`IPseudoRandomAlgorithm`](IPseudoRandomAlgorithm.md)

#### Returns

`ISeedDrivenRandomOptions`

***

### withSeed()

> **withSeed**(`seed`): `ISeedDrivenRandomOptions`

Sets the seed every value derives from: a safe integer or a string.

#### Parameters

##### seed

`string` \| `number`

#### Returns

`ISeedDrivenRandomOptions`
