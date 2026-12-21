[@solidora/random](../../index.md) / [deterministic](../index.md) / ISourceDrivenRandomOptions

# Interface: ISourceDrivenRandomOptions

`asDrivenBy()` once `withSource()` was called: complete.

## Properties

### \[driveState\]?

> `readonly` `optional` **\[driveState\]?**: `"source"`

Type-only mark: never set at runtime.

## Methods

### withSource()

> **withSource**(`source`): `ISourceDrivenRandomOptions`

Derives every value from the bytes `source` returns, 4 bytes per 32-bit word. Give a
deterministic source, such as the `secureRandomness` of a deterministic
`@solidora/cryptography` provider: a native one makes the values non-deterministic.

#### Parameters

##### source

`IRandomByteGenerator$1`

#### Returns

`ISourceDrivenRandomOptions`
