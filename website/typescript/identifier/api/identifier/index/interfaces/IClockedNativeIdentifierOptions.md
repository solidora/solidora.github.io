[@solidora/identifier](../../index.md) / [index](../index.md) / IClockedNativeIdentifierOptions

# Interface: IClockedNativeIdentifierOptions

`asNative()`'s options once `withClock()` was called: every kind is offered.

## Properties

### \[nativeState\]?

> `readonly` `optional` **\[nativeState\]?**: `"clocked"`

Type-only mark: never set at runtime.

## Methods

### withClock()

> **withClock**(`clock`): `IClockedNativeIdentifierOptions`

Reads the time from `clock` instead: the last call wins.

#### Parameters

##### clock

[`ITimestampClock`](ITimestampClock.md)

#### Returns

`IClockedNativeIdentifierOptions`

#### Throws

If `clock` has no `timestampNow()` method.

***

### withMillisecondOverflow()

> **withMillisecondOverflow**(`behavior`): `IClockedNativeIdentifierOptions`

What `"uuid7"` and `"ulid"` do once a millisecond holds more ids than their random part
counts: `"advance"` (default) moves to the next millisecond, `"throw"` throws a `RangeError`.

#### Parameters

##### behavior

[`MillisecondOverflowBehavior`](../type-aliases/MillisecondOverflowBehavior.md)

#### Returns

`IClockedNativeIdentifierOptions`

#### Throws

If `behavior` is neither `"advance"` nor `"throw"`.
