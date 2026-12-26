[@solidora/identifier](../../index.md) / [index](../index.md) / INativeIdentifierOptions

# Interface: INativeIdentifierOptions

`asNative()`'s options, before `withClock()`: randomness is always `crypto.getRandomValues`,
so `"uuid4"`, `"nanoId"` and `"randomId"` are offered.

## Properties

### \[nativeState\]?

> `readonly` `optional` **\[nativeState\]?**: `"none"`

Type-only mark: never set at runtime.

## Methods

### withClock()

> **withClock**(`clock`): [`IClockedNativeIdentifierOptions`](IClockedNativeIdentifierOptions.md)

Reads the time from `clock`, once per time-based id, which offers every kind.

#### Parameters

##### clock

[`ITimestampClock`](ITimestampClock.md)

#### Returns

[`IClockedNativeIdentifierOptions`](IClockedNativeIdentifierOptions.md)

#### Throws

If `clock` has no `timestampNow()` method.
