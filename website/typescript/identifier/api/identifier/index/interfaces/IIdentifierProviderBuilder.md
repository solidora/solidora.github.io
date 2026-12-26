[@solidora/identifier](../../index.md) / [index](../index.md) / IIdentifierProviderBuilder

# Interface: IIdentifierProviderBuilder

Starts building a native identifier provider: pick the mode first.

## Methods

### asNative()

#### Call Signature

> **asNative**(): [`INativeIdentifierProviderBuilder`](INativeIdentifierProviderBuilder.md)\<[`RandomizedIdentifierKind`](../type-aliases/RandomizedIdentifierKind.md)\>

Generates from `crypto.getRandomValues`, with no clock: `"uuid4"`, `"nanoId"` and `"randomId"`.

##### Returns

[`INativeIdentifierProviderBuilder`](INativeIdentifierProviderBuilder.md)\<[`RandomizedIdentifierKind`](../type-aliases/RandomizedIdentifierKind.md)\>

#### Call Signature

> **asNative**(`configure`): [`INativeIdentifierProviderBuilder`](INativeIdentifierProviderBuilder.md)\<keyof [`IdentifierKinds`](IdentifierKinds.md)\>

Generates from `crypto.getRandomValues` and the clock `configure` sets: every kind, e.g.
`(native) => native.withClock(clock)`.

##### Parameters

###### configure

(`native`) => [`IClockedNativeIdentifierOptions`](IClockedNativeIdentifierOptions.md)

##### Returns

[`INativeIdentifierProviderBuilder`](INativeIdentifierProviderBuilder.md)\<keyof [`IdentifierKinds`](IdentifierKinds.md)\>

##### Throws

If `configure` is not a function, returns something other than the
options it was given, or sets an overflow behavior but no clock.

#### Call Signature

> **asNative**(`configure`): [`INativeIdentifierProviderBuilder`](INativeIdentifierProviderBuilder.md)\<[`RandomizedIdentifierKind`](../type-aliases/RandomizedIdentifierKind.md)\>

Generates from `crypto.getRandomValues`, with no clock: `"uuid4"`, `"nanoId"` and `"randomId"`.

##### Parameters

###### configure

(`native`) => [`INativeIdentifierOptions`](INativeIdentifierOptions.md)

##### Returns

[`INativeIdentifierProviderBuilder`](INativeIdentifierProviderBuilder.md)\<[`RandomizedIdentifierKind`](../type-aliases/RandomizedIdentifierKind.md)\>

##### Throws

If `configure` is not a function, or returns something other than the
options it was given.
