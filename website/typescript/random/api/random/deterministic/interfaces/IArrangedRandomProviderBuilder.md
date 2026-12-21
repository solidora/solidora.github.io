[@solidora/random](../../index.md) / [deterministic](../index.md) / IArrangedRandomProviderBuilder

# Interface: IArrangedRandomProviderBuilder\<TRoles\>

Builds an arranged random provider.

## Type Parameters

### TRoles

`TRoles`

## Methods

### conformTo()

> **conformTo**(`contract`): [`IConformedRandomProviderBuilder`](../../index/interfaces/IConformedRandomProviderBuilder.md)\<`TRoles` & [`ISecureRandom`](../../index/interfaces/ISecureRandom.md)\>

Types the declared roles as `"secure"`, a test double for code asking for them with
`ISecureRandom`, e.g. `IRandomPicker & ISecureRandom`.

#### Parameters

##### contract

`"secure"`

#### Returns

[`IConformedRandomProviderBuilder`](../../index/interfaces/IConformedRandomProviderBuilder.md)\<`TRoles` & [`ISecureRandom`](../../index/interfaces/ISecureRandom.md)\>

#### Throws

If `contract` is not `"secure"`.

***

### create()

> **create**(): `TRoles`

Builds a provider with exactly the declared roles.

#### Returns

`TRoles`

#### Throws

If a declared value is invalid.
