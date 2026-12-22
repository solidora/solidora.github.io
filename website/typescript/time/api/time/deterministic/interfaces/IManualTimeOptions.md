[@solidora/time](../../index.md) / [deterministic](../index.md) / IManualTimeOptions

# Interface: IManualTimeOptions\<TDate\>

Sets a manual clock's inputs, inside `asManual()`; each has a default.

## Type Parameters

### TDate

`TDate`

## Methods

### withInitialTime()

> **withInitialTime**(`initialDateTime`): `IManualTimeOptions`\<`TDate`\>

Sets the initial time; defaults to the Unix epoch.

#### Parameters

##### initialDateTime

`string` \| `number` \| `TDate`

#### Returns

`IManualTimeOptions`\<`TDate`\>

#### Throws

If the time is invalid.

***

### withMoveUntilTimersLimit()

> **withMoveUntilTimersLimit**(`limit`): `IManualTimeOptions`\<`TDate`\>

Sets how many timers `moveUntil()` may fire; defaults to 1000.

#### Parameters

##### limit

`number`

#### Returns

`IManualTimeOptions`\<`TDate`\>

#### Throws

If `limit` is not a positive integer.
