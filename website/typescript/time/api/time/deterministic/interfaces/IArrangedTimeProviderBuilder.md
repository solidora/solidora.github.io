[@solidora/time](../../index.md) / [deterministic](../index.md) / IArrangedTimeProviderBuilder

# Interface: IArrangedTimeProviderBuilder\<TDate, TExtra, TRules\>

Builds an arranged deterministic time provider.

## Extends

- `ICreateTimeProvider`\<[`WithAddonTypeRules`](../../index/type-aliases/WithAddonTypeRules.md)\<[`IDeterministicTimeProvider`](IDeterministicTimeProvider.md)\<`TDate`\> & `TExtra`, `TRules`\>\>
- `IComposeWithTimezone`\<`IArrangedTimeProviderBuilder`\<`TDate`, `TExtra`, `TRules`\>\>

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

> **withDefaultTimezone**(): `IArrangedTimeProviderBuilder`

Restores the default timezone (`Etc/UTC`).

#### Returns

`IArrangedTimeProviderBuilder`

A new builder; this one is unchanged.

#### Inherited from

`IComposeWithTimezone.withDefaultTimezone`

***

### withHostTimezone()

> **withHostTimezone**(): `IArrangedTimeProviderBuilder`

Uses the host timezone.

#### Returns

`IArrangedTimeProviderBuilder`

A new builder; this one is unchanged.

#### Inherited from

`IComposeWithTimezone.withHostTimezone`

***

### withTimezone()

> **withTimezone**(`timezone`): `IArrangedTimeProviderBuilder`

Sets the local timezone.

#### Parameters

##### timezone

`string`

The local timezone.

#### Returns

`IArrangedTimeProviderBuilder`

A new builder; this one is unchanged.

#### Inherited from

`IComposeWithTimezone.withTimezone`
