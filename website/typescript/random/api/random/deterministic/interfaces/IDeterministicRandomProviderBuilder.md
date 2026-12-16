[@solidora/random](../../index.md) / [deterministic](../index.md) / IDeterministicRandomProviderBuilder

# Interface: IDeterministicRandomProviderBuilder

Chooses how a deterministic random provider draws its values.

## Methods

### asFixed()

> **asFixed**(): [`IFixedRandomProviderBuilder`](IFixedRandomProviderBuilder.md)

Returns the same declared value on every call.

#### Returns

[`IFixedRandomProviderBuilder`](IFixedRandomProviderBuilder.md)

***

### asSeeded()

> **asSeeded**(): [`ISeededRandomProviderBuilder`](ISeededRandomProviderBuilder.md)

Draws from a seeded algorithm: the same seed gives the same values.

#### Returns

[`ISeededRandomProviderBuilder`](ISeededRandomProviderBuilder.md)

***

### asSequential()

> **asSequential**(): [`ISequentialRandomProviderBuilder`](ISequentialRandomProviderBuilder.md)

Returns declared values in order, then repeats the last one.

#### Returns

[`ISequentialRandomProviderBuilder`](ISequentialRandomProviderBuilder.md)
