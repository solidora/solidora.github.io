[@solidora/random](../../index.md) / [index](../index.md) / IRandomProviderBuilder

# Interface: IRandomProviderBuilder

Starts building a native random provider: pick the mode first.

## Methods

### asNative()

#### Call Signature

> **asNative**(): [`INativeRandomProviderBuilder`](INativeRandomProviderBuilder.md)

Draws every value from `bestEffortRandomSource`, or, after `conformTo("secure")`, from
`crypto.getRandomValues` only.

##### Returns

[`INativeRandomProviderBuilder`](INativeRandomProviderBuilder.md)

#### Call Signature

> **asNative**(`configure`): [`INativeRandomProviderBuilder`](INativeRandomProviderBuilder.md)

Draws every value from `crypto.getRandomValues` only:
`(native) => native.withSource(cryptoRandomSource)`. May then `conformTo("secure")`.

##### Parameters

###### configure

(`native`) => [`ICryptoSourcedNativeRandomOptions`](ICryptoSourcedNativeRandomOptions.md)

##### Returns

[`INativeRandomProviderBuilder`](INativeRandomProviderBuilder.md)

##### Throws

If `configure` is not a function, sets no source, or returns something
other than the options it was given.

#### Call Signature

> **asNative**(`configure`): [`ISourcedRandomProviderBuilder`](ISourcedRandomProviderBuilder.md)

Draws every value from the source `configure` sets, and only from it, e.g.
`(native) => native.withSource(mathRandomSource)`.

##### Parameters

###### configure

(`native`) => [`IBestEffortSourcedNativeRandomOptions`](IBestEffortSourcedNativeRandomOptions.md) \| [`IMathRandomSourcedNativeRandomOptions`](IMathRandomSourcedNativeRandomOptions.md)

##### Returns

[`ISourcedRandomProviderBuilder`](ISourcedRandomProviderBuilder.md)

##### Throws

If `configure` is not a function, sets no source, or returns something
other than the options it was given.
