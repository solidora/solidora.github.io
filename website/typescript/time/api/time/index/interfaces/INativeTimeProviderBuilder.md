[@solidora/time](../../index.md) / [index](../index.md) / INativeTimeProviderBuilder

# Interface: INativeTimeProviderBuilder\<TDate, TExtra, TRules\>

Builds a native time provider: real clock, timers and microtasks.

## Extends

- `ICreateTimeProvider`\<[`WithAddonTypeRules`](../type-aliases/WithAddonTypeRules.md)\<[`ITimeProvider`](ITimeProvider.md)\<`TDate`\> & `TExtra`, `TRules`\>\>
- `IComposeWithTimezone`\<`INativeTimeProviderBuilder`\<`TDate`, `TExtra`, `TRules`\>\>

## Type Parameters

### TDate

`TDate`

### TExtra

`TExtra` = `unknown`

### TRules

`TRules` *extends* [`IAddonTypeRule`](IAddonTypeRule.md) = [`INoAddonTypeRule`](INoAddonTypeRule.md)

## Methods

### create()

> **create**(): [`WithAddonTypeRules`](../type-aliases/WithAddonTypeRules.md)

Builds the time provider.

#### Returns

[`WithAddonTypeRules`](../type-aliases/WithAddonTypeRules.md)

#### Inherited from

`ICreateTimeProvider.create`

***

### withDefaultTimezone()

> **withDefaultTimezone**(): `INativeTimeProviderBuilder`

Restores the default timezone (`Etc/UTC`).

#### Returns

`INativeTimeProviderBuilder`

A new builder; this one is unchanged.

#### Inherited from

`IComposeWithTimezone.withDefaultTimezone`

***

### withHostTimezone()

> **withHostTimezone**(): `INativeTimeProviderBuilder`

Uses the host timezone.

#### Returns

`INativeTimeProviderBuilder`

A new builder; this one is unchanged.

#### Inherited from

`IComposeWithTimezone.withHostTimezone`

***

### withTimezone()

> **withTimezone**(`timezone`): `INativeTimeProviderBuilder`

Sets the local timezone.

#### Parameters

##### timezone

`string`

The local timezone.

#### Returns

`INativeTimeProviderBuilder`

A new builder; this one is unchanged.

#### Inherited from

`IComposeWithTimezone.withTimezone`
