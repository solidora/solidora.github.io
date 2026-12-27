[@solidora/time](../../index.md) / [deterministic](../index.md) / IManualTimeProviderBuilder

# Interface: IManualTimeProviderBuilder\<TDate, TExtra, TRules\>

Builds a manual deterministic time provider.

## Extends

- `ICreateTimeProvider`\<[`WithAddonTypeRules`](../../index/type-aliases/WithAddonTypeRules.md)\<[`IManualTimeProvider`](IManualTimeProvider.md)\<`TDate`\> & `TExtra`, `TRules`\>\>
- `IComposeWithTimezone`\<`IManualTimeProviderBuilder`\<`TDate`, `TExtra`, `TRules`\>\>

## Type Parameters

### TDate

`TDate`

### TExtra

`TExtra` = `unknown`

### TRules

`TRules` *extends* [`IAddonTypeRule`](../../index/interfaces/IAddonTypeRule.md) = [`INoAddonTypeRule`](../../index/interfaces/INoAddonTypeRule.md)

## Methods

### create()

> **create**(): [`WithAddonTypeRules`](../../index/type-aliases/WithAddonTypeRules.md)

Builds the time provider.

#### Returns

[`WithAddonTypeRules`](../../index/type-aliases/WithAddonTypeRules.md)

#### Inherited from

`ICreateTimeProvider.create`

***

### withDefaultTimezone()

> **withDefaultTimezone**(): `IManualTimeProviderBuilder`

Restores the default timezone (`Etc/UTC`).

#### Returns

`IManualTimeProviderBuilder`

A new builder; this one is unchanged.

#### Inherited from

`IComposeWithTimezone.withDefaultTimezone`

***

### withHostTimezone()

> **withHostTimezone**(): `IManualTimeProviderBuilder`

Uses the host timezone.

#### Returns

`IManualTimeProviderBuilder`

A new builder; this one is unchanged.

#### Inherited from

`IComposeWithTimezone.withHostTimezone`

***

### withTimezone()

> **withTimezone**(`timezone`): `IManualTimeProviderBuilder`

Sets the local timezone.

#### Parameters

##### timezone

`string`

The local timezone.

#### Returns

`IManualTimeProviderBuilder`

A new builder; this one is unchanged.

#### Inherited from

`IComposeWithTimezone.withTimezone`
