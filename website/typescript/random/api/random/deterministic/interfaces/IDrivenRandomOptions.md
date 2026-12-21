[@solidora/random](../../index.md) / [deterministic](../index.md) / IDrivenRandomOptions

# Interface: IDrivenRandomOptions

Configures `asDrivenBy()`: values derive either from a seed (`withSeed()`, plus
`withAlgorithm()` if you like) or from a deterministic byte source (`withSource()`), never both.

## Properties

### \[driveState\]?

> `readonly` `optional` **\[driveState\]?**: `"none"`

Type-only mark: never set at runtime.

## Methods

### withAlgorithm()

> **withAlgorithm**(`algorithm`): [`IAlgorithmDrivenRandomOptions`](IAlgorithmDrivenRandomOptions.md)

Sets the pseudorandom algorithm, `sfc32PseudoRandomAlgorithm` by default. Needs a seed too.

#### Parameters

##### algorithm

[`IPseudoRandomAlgorithm`](IPseudoRandomAlgorithm.md)

#### Returns

[`IAlgorithmDrivenRandomOptions`](IAlgorithmDrivenRandomOptions.md)

#### Throws

If `algorithm` is not one, or a source was set.

***

### withSeed()

> **withSeed**(`seed`): [`ISeedDrivenRandomOptions`](ISeedDrivenRandomOptions.md)

Sets the seed every value derives from: a safe integer or a string.

#### Parameters

##### seed

`string` \| `number`

#### Returns

[`ISeedDrivenRandomOptions`](ISeedDrivenRandomOptions.md)

#### Throws

If the seed is not a number or a string, or a source was set.

#### Throws

If a number seed is not a safe integer.

***

### withSource()

> **withSource**(`source`): [`ISourceDrivenRandomOptions`](ISourceDrivenRandomOptions.md)

Derives every value from the bytes `source` returns, 4 bytes per 32-bit word. Give a
deterministic source, such as the `secureRandomness` of a deterministic
`@solidora/cryptography` provider: a native one makes the values non-deterministic.

#### Parameters

##### source

`IRandomByteGenerator$1`

#### Returns

[`ISourceDrivenRandomOptions`](ISourceDrivenRandomOptions.md)

#### Throws

If `source` can't draw bytes, or a seed or algorithm was set.
