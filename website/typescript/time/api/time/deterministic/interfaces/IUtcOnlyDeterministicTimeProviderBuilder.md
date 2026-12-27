[@solidora/time](../../index.md) / [deterministic](../index.md) / IUtcOnlyDeterministicTimeProviderBuilder

# Interface: IUtcOnlyDeterministicTimeProviderBuilder\<TDate, TExtra, TRules\>

Entry point for building a deterministic UTC-only time provider: add addons, then pick the mode.

## Extends

- `IAsModeBuilders`\<`TDate`, [`IUtcOnlyArrangedTimeProviderBuilder`](IUtcOnlyArrangedTimeProviderBuilder.md)\<`TDate`, `TExtra`, `TRules`\>, [`IUtcOnlyManualTimeProviderBuilder`](IUtcOnlyManualTimeProviderBuilder.md)\<`TDate`, `TExtra`, `TRules`\>\>

## Type Parameters

### TDate

`TDate`

### TExtra

`TExtra` = `unknown`

### TRules

`TRules` *extends* [`IAddonTypeRule`](../../index/interfaces/IAddonTypeRule.md) = [`INoAddonTypeRule`](../../index/interfaces/INoAddonTypeRule.md)

## Methods

### asArranged()

> **asArranged**(`arrange`): [`IUtcOnlyArrangedTimeProviderBuilder`](IUtcOnlyArrangedTimeProviderBuilder.md)

Starts a time provider whose clock reads return the times you arrange.

#### Parameters

##### arrange

(`arrange`) => [`IDeclaredArrangedTimeOptions`](IDeclaredArrangedTimeOptions.md)\<`TDate`\>

Declares the times with `withFixedTime()` or `withTimeSequence()` and returns the result.

#### Returns

[`IUtcOnlyArrangedTimeProviderBuilder`](IUtcOnlyArrangedTimeProviderBuilder.md)

#### Throws

If `arrange` is not a function, or doesn't return the options it was given, with a time declared.

#### Example

```ts
createTimeProvider(adapter).asArranged((arrange) => arrange.withFixedTime("2026-01-01")).create();
```

#### Inherited from

`IAsModeBuilders.asArranged`

***

### asManual()

> **asManual**(`manual?`): [`IUtcOnlyManualTimeProviderBuilder`](IUtcOnlyManualTimeProviderBuilder.md)

Starts a manual time provider, whose clock you move yourself.

#### Parameters

##### manual?

(`manual`) => [`IManualTimeOptions`](IManualTimeOptions.md)\<`TDate`\>

Optionally sets the initial time and the `moveUntil()` timers limit, and returns the result.

#### Returns

[`IUtcOnlyManualTimeProviderBuilder`](IUtcOnlyManualTimeProviderBuilder.md)

#### Throws

If `manual` is given but not a function, or doesn't return the options it was given.

#### Example

```ts
createTimeProvider(adapter).asManual((manual) => manual.withInitialTime("2026-01-01")).create();
```

#### Inherited from

`IAsModeBuilders.asManual`

***

### use()

> **use**\<`TSurface`, `TRule`\>(`addon`): `IUtcOnlyDeterministicTimeProviderBuilder`\<`TDate`, `TExtra` & `TSurface`, `TRules` \| `TRule`\>

Adds an addon: call its factory, e.g. `use(addon())`.

#### Type Parameters

##### TSurface

`TSurface` *extends* `object`

##### TRule

`TRule` *extends* [`IAddonTypeRule`](../../index/interfaces/IAddonTypeRule.md) = [`INoAddonTypeRule`](../../index/interfaces/INoAddonTypeRule.md)

#### Parameters

##### addon

[`IDeterministicAddon`](IDeterministicAddon.md)\<`TDate`, `TSurface`, `TRule`\>

The addon.

#### Returns

`IUtcOnlyDeterministicTimeProviderBuilder`\<`TDate`, `TExtra` & `TSurface`, `TRules` \| `TRule`\>

A new builder; this one is unchanged.

#### Throws

If an addon of the same name was already added.
