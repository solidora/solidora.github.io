[@solidora/random](../../index.md) / [deterministic](../index.md) / IDeterministicRandomProviderBuilder

# Interface: IDeterministicRandomProviderBuilder

Chooses how a deterministic random provider draws its values.

## Methods

### asArranged()

> **asArranged**\<`TRoles`\>(`arrange`): [`IArrangedRandomProviderBuilder`](IArrangedRandomProviderBuilder.md)\<`TRoles`\>

Returns the values `arrange` declares, fixed or in sequence, e.g.
`(arrange) => arrange.withFixedPickedIndex(2)`. Declare at least one role.

#### Type Parameters

##### TRoles

`TRoles` *extends* `object`

#### Parameters

##### arrange

(`arrange`) => [`IArrangedRandomOptions`](IArrangedRandomOptions.md)\<`TRoles`\>

#### Returns

[`IArrangedRandomProviderBuilder`](IArrangedRandomProviderBuilder.md)\<`TRoles`\>

#### Throws

If `arrange` is not a function, declares no role, or returns something
other than the options it was given.

***

### asDrivenBy()

#### Call Signature

> **asDrivenBy**(`drive`): [`IDrivenRandomProviderBuilder`](IDrivenRandomProviderBuilder.md)\<[`ISeededRandomProvider`](ISeededRandomProvider.md)\>

Derives every value from a seeded pseudorandom algorithm, e.g.
`(drive) => drive.withSeed(42)`: the same seed and algorithm give the same values on every
runtime.

##### Parameters

###### drive

(`drive`) => [`ISeedDrivenRandomOptions`](ISeedDrivenRandomOptions.md)

##### Returns

[`IDrivenRandomProviderBuilder`](IDrivenRandomProviderBuilder.md)\<[`ISeededRandomProvider`](ISeededRandomProvider.md)\>

##### Throws

If `drive` is not a function, sets no seed, or returns something other
than the options it was given.

#### Call Signature

> **asDrivenBy**(`drive`): [`IDrivenRandomProviderBuilder`](IDrivenRandomProviderBuilder.md)\<[`IRandomProvider`](../../index/interfaces/IRandomProvider.md)\>

Derives every value from a deterministic byte source, e.g.
`(drive) => drive.withSource(cryptography.secureRandomness)` with a deterministic
`@solidora/cryptography` provider.

##### Parameters

###### drive

(`drive`) => [`ISourceDrivenRandomOptions`](ISourceDrivenRandomOptions.md)

##### Returns

[`IDrivenRandomProviderBuilder`](IDrivenRandomProviderBuilder.md)\<[`IRandomProvider`](../../index/interfaces/IRandomProvider.md)\>

##### Throws

If `drive` is not a function, sets no source, or returns something
other than the options it was given.
