[@solidora/random](../../index.md) / [index](../index.md) / createRandomProvider

# Function: createRandomProvider()

> **createRandomProvider**(): [`IRandomProviderBuilder`](../interfaces/IRandomProviderBuilder.md)

Starts building a native random provider: `asNative()` draws from `bestEffortRandomSource`,
`asNative((native) => native.withSource(source))` only from the source it sets, and
`asNative().conformTo("secure")` only from `cryptoRandomSource`.

## Returns

[`IRandomProviderBuilder`](../interfaces/IRandomProviderBuilder.md)
