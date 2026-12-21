[@solidora/random](../../index.md) / [deterministic](../index.md) / IAlgorithmDrivenRandomOptions

# Interface: IAlgorithmDrivenRandomOptions

`asDrivenBy()` once `withAlgorithm()` was called: it still needs `withSeed()`.

## Properties

### \[driveState\]?

> `readonly` `optional` **\[driveState\]?**: `"algorithm"`

Type-only mark: never set at runtime.

## Methods

### withAlgorithm()

> **withAlgorithm**(`algorithm`): `IAlgorithmDrivenRandomOptions`

Sets the pseudorandom algorithm, `sfc32PseudoRandomAlgorithm` by default. Needs a seed too.

#### Parameters

##### algorithm

[`IPseudoRandomAlgorithm`](IPseudoRandomAlgorithm.md)

#### Returns

`IAlgorithmDrivenRandomOptions`

***

### withSeed()

> **withSeed**(`seed`): [`ISeedDrivenRandomOptions`](ISeedDrivenRandomOptions.md)

Sets the seed every value derives from: a safe integer or a string.

#### Parameters

##### seed

`string` \| `number`

#### Returns

[`ISeedDrivenRandomOptions`](ISeedDrivenRandomOptions.md)
