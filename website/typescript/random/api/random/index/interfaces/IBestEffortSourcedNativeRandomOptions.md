[@solidora/random](../../index.md) / [index](../index.md) / IBestEffortSourcedNativeRandomOptions

# Interface: IBestEffortSourcedNativeRandomOptions

`asNative()` once `withSource(bestEffortRandomSource)` was called: never secure.

## Extends

- [`INativeRandomSourceSetter`](INativeRandomSourceSetter.md)

## Properties

### \[nativeState\]?

> `readonly` `optional` **\[nativeState\]?**: `"bestEffort"`

Type-only mark: never set at runtime.

## Methods

### withSource()

#### Call Signature

> **withSource**(`source`): [`ICryptoSourcedNativeRandomOptions`](ICryptoSourcedNativeRandomOptions.md)

Draws every value from `crypto.getRandomValues` only. The provider may still
`conformTo("secure")`.

##### Parameters

###### source

[`ICryptoRandomSource`](ICryptoRandomSource.md)

##### Returns

[`ICryptoSourcedNativeRandomOptions`](ICryptoSourcedNativeRandomOptions.md)

##### Throws

If `source` is not one of the native sources.

##### Inherited from

[`INativeRandomSourceSetter`](INativeRandomSourceSetter.md).[`withSource`](INativeRandomSourceSetter.md#withsource)

#### Call Signature

> **withSource**(`source`): [`IMathRandomSourcedNativeRandomOptions`](IMathRandomSourcedNativeRandomOptions.md)

Draws every value from `Math.random` only.

##### Parameters

###### source

[`IMathRandomSource`](IMathRandomSource.md)

##### Returns

[`IMathRandomSourcedNativeRandomOptions`](IMathRandomSourcedNativeRandomOptions.md)

##### Throws

If `source` is not one of the native sources.

##### Inherited from

[`INativeRandomSourceSetter`](INativeRandomSourceSetter.md).[`withSource`](INativeRandomSourceSetter.md#withsource)

#### Call Signature

> **withSource**(`source`): `IBestEffortSourcedNativeRandomOptions`

Draws every value from `crypto.getRandomValues` where the runtime has it, else from
`Math.random`.

##### Parameters

###### source

[`IBestEffortRandomSource`](IBestEffortRandomSource.md)

##### Returns

`IBestEffortSourcedNativeRandomOptions`

##### Throws

If `source` is not one of the native sources.

##### Inherited from

[`INativeRandomSourceSetter`](INativeRandomSourceSetter.md).[`withSource`](INativeRandomSourceSetter.md#withsource)

#### Call Signature

> **withSource**(`source`): `IBestEffortSourcedNativeRandomOptions` \| [`IMathRandomSourcedNativeRandomOptions`](IMathRandomSourcedNativeRandomOptions.md)

Draws every value from `source`, typed as any of the native sources: the provider can't
`conformTo("secure")`, as `source` may not be `cryptoRandomSource`.

##### Parameters

###### source

[`INativeRandomSource`](INativeRandomSource.md)

##### Returns

`IBestEffortSourcedNativeRandomOptions` \| [`IMathRandomSourcedNativeRandomOptions`](IMathRandomSourcedNativeRandomOptions.md)

##### Throws

If `source` is not one of the native sources.

##### Inherited from

[`INativeRandomSourceSetter`](INativeRandomSourceSetter.md).[`withSource`](INativeRandomSourceSetter.md#withsource)
