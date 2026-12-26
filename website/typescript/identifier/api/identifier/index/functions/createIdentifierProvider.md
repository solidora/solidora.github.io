[@solidora/identifier](../../index.md) / [index](../index.md) / createIdentifierProvider

# Function: createIdentifierProvider()

> **createIdentifierProvider**(): [`IIdentifierProviderBuilder`](../interfaces/IIdentifierProviderBuilder.md)

Starts building a native identifier provider: `asNative()` generates `"uuid4"`, `"nanoId"` and
`"randomId"` from `crypto.getRandomValues`, `asNative((native) => native.withClock(clock))`
every kind.

## Returns

[`IIdentifierProviderBuilder`](../interfaces/IIdentifierProviderBuilder.md)
