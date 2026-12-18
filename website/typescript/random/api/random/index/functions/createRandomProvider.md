[@solidora/random](../../index.md) / [index](../index.md) / createRandomProvider

# Function: createRandomProvider()

> **createRandomProvider**(): [`IRandomProviderBuilder`](../interfaces/IRandomProviderBuilder.md)

Starts building a random provider drawing from the system: `crypto.getRandomValues` when the
runtime has it, else `Math.random`. Not meant for cryptographic use.

## Returns

[`IRandomProviderBuilder`](../interfaces/IRandomProviderBuilder.md)
