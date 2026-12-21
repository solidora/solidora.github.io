[@solidora/random](../index.md) / index

# index

Native random providers: draw from `crypto.getRandomValues` with a `Math.random` fallback by
default, only from the source `asNative((native) => native.withSource(source))` sets, or only
from `crypto.getRandomValues` with `asNative().conformTo("secure")`.

## Interfaces

- [IBestEffortRandomSource](interfaces/IBestEffortRandomSource.md)
- [IBestEffortSourcedNativeRandomOptions](interfaces/IBestEffortSourcedNativeRandomOptions.md)
- [IConformedRandomProviderBuilder](interfaces/IConformedRandomProviderBuilder.md)
- [ICryptoRandomSource](interfaces/ICryptoRandomSource.md)
- [ICryptoSourcedNativeRandomOptions](interfaces/ICryptoSourcedNativeRandomOptions.md)
- [IMathRandomSource](interfaces/IMathRandomSource.md)
- [IMathRandomSourcedNativeRandomOptions](interfaces/IMathRandomSourcedNativeRandomOptions.md)
- [INativeRandomOptions](interfaces/INativeRandomOptions.md)
- [INativeRandomProviderBuilder](interfaces/INativeRandomProviderBuilder.md)
- [INativeRandomSource](interfaces/INativeRandomSource.md)
- [INativeRandomSourceSetter](interfaces/INativeRandomSourceSetter.md)
- [IRandomEventDecider](interfaces/IRandomEventDecider.md)
- [IRandomManyNumberGenerator](interfaces/IRandomManyNumberGenerator.md)
- [IRandomManyPicker](interfaces/IRandomManyPicker.md)
- [IRandomNumberGenerator](interfaces/IRandomNumberGenerator.md)
- [IRandomPicker](interfaces/IRandomPicker.md)
- [IRandomProvider](interfaces/IRandomProvider.md)
- [IRandomProviderBuilder](interfaces/IRandomProviderBuilder.md)
- [IRandomShuffler](interfaces/IRandomShuffler.md)
- [ISecureRandom](interfaces/ISecureRandom.md)
- [ISecureRandomProvider](interfaces/ISecureRandomProvider.md)
- [ISourcedRandomProviderBuilder](interfaces/ISourcedRandomProviderBuilder.md)
- [IWeightedChoice](interfaces/IWeightedChoice.md)

## Type Aliases

- [Likelihood](type-aliases/Likelihood.md)
- [LowerBound](type-aliases/LowerBound.md)
- [RandomContract](type-aliases/RandomContract.md)
- [RandomManyRange](type-aliases/RandomManyRange.md)
- [RandomRange](type-aliases/RandomRange.md)
- [UpperBound](type-aliases/UpperBound.md)

## Variables

- [bestEffortRandomSource](variables/bestEffortRandomSource.md)
- [cryptoRandomSource](variables/cryptoRandomSource.md)
- [mathRandomSource](variables/mathRandomSource.md)

## Functions

- [createRandomProvider](functions/createRandomProvider.md)
