[@solidora/time](../../index.md) / [deterministic](../index.md) / IDeterministicTimeProviderBuilder

# Interface: IDeterministicTimeProviderBuilder\<TDate, TExtra, TRules\>

Entry point for building a deterministic time provider: add addons, then pick the mode.

## Extends

- `IAsModeBuilders`\<`TDate`, [`IArrangedTimeProviderBuilder`](IArrangedTimeProviderBuilder.md)\<`TDate`, `TExtra`, `TRules`\>, [`IManualTimeProviderBuilder`](IManualTimeProviderBuilder.md)\<`TDate`, `TExtra`, `TRules`\>\>

## Type Parameters

### TDate

`TDate`

### TExtra

`TExtra` = `unknown`

### TRules

`TRules` *extends* [`IAddonTypeRule`](../../index/interfaces/IAddonTypeRule.md) = [`INoAddonTypeRule`](../../index/interfaces/INoAddonTypeRule.md)

## Methods

### asArranged()

> **asArranged**(`arrange`): [`IArrangedTimeProviderBuilder`](IArrangedTimeProviderBuilder.md)

Starts a time provider whose clock reads return the times you arrange.

#### Parameters

##### arrange

(`arrange`) => [`IDeclaredArrangedTimeOptions`](IDeclaredArrangedTimeOptions.md)\<`TDate`\>

Declares the times with `withFixedTime()` or `withTimeSequence()` and returns the result.

#### Returns

[`IArrangedTimeProviderBuilder`](IArrangedTimeProviderBuilder.md)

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

> **asManual**(`manual?`): [`IManualTimeProviderBuilder`](IManualTimeProviderBuilder.md)

Starts a manual time provider, whose clock you move yourself.

#### Parameters

##### manual?

(`manual`) => [`IManualTimeOptions`](IManualTimeOptions.md)\<`TDate`\>

Optionally sets the initial time and the `moveUntil()` timers limit, and returns the result.

#### Returns

[`IManualTimeProviderBuilder`](IManualTimeProviderBuilder.md)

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

> **use**\<`TSurface`, `TRule`\>(`addon`): `IDeterministicTimeProviderBuilder`\<`TDate`, `TExtra` & `TSurface`, `TRules` \| `TRule`\>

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

`IDeterministicTimeProviderBuilder`\<`TDate`, `TExtra` & `TSurface`, `TRules` \| `TRule`\>

A new builder; this one is unchanged.

#### Throws

If an addon of the same name was already added.
