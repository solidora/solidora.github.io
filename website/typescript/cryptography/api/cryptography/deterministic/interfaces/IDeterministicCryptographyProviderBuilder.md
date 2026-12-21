[@solidora/cryptography](../../index.md) / [deterministic](../index.md) / IDeterministicCryptographyProviderBuilder

# Interface: IDeterministicCryptographyProviderBuilder

Starts a deterministic cryptography provider, for tests: pick how its values are produced.
A mode's inputs are declared in its callback; the algorithm settings come after the mode.

## Methods

### asArranged()

> **asArranged**(`arrange?`): [`IArrangedCryptographyProviderBuilder`](IArrangedCryptographyProviderBuilder.md)

You declare every random bytes, nonce and key value the provider returns, in `arrange`,
e.g. `asArranged((arrange) => arrange.withFixedNonce(nonce))`. An undeclared value throws
a `TypeError` when the provider needs it.

#### Parameters

##### arrange?

(`arrange`) => [`IArrangedCryptographyOptions`](IArrangedCryptographyOptions.md)

#### Returns

[`IArrangedCryptographyProviderBuilder`](IArrangedCryptographyProviderBuilder.md)

#### Throws

If `arrange` is not a function or doesn't return the object it was given.

***

### asDrivenBy()

> **asDrivenBy**(`drive`): [`IDrivenCryptographyProviderBuilder`](IDrivenCryptographyProviderBuilder.md)

Every random bytes, nonce and key value comes from the byte source set in `drive`, e.g.
`asDrivenBy((drive) => drive.withSource(source))`: the same source output gives the
same values in every solidora language.

#### Parameters

##### drive

(`drive`) => [`ISourceDrivenCryptographyOptions`](ISourceDrivenCryptographyOptions.md)

#### Returns

[`IDrivenCryptographyProviderBuilder`](IDrivenCryptographyProviderBuilder.md)

#### Throws

If `drive` is not a function, doesn't return the object it was given, or
sets no source.
