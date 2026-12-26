[@solidora/identifier](../../index.md) / [deterministic](../index.md) / IClockedRandomizedDrivenIdentifierOptions

# Interface: IClockedRandomizedDrivenIdentifierOptions

`asDrivenBy()`'s options with a clock and a random source: every kind.

## Properties

### \[drivenState\]?

> `readonly` `optional` **\[drivenState\]?**: `"clocked randomized"`

Type-only mark: never set at runtime.

## Methods

### withClock()

> **withClock**(`clock`): `IClockedRandomizedDrivenIdentifierOptions`

Reads the time from `clock`, once per time-based id: `"timestampSequenceId"` alone, every
kind with `withRandomSource()` too.

#### Parameters

##### clock

[`ITimestampClock`](../../index/interfaces/ITimestampClock.md)

#### Returns

`IClockedRandomizedDrivenIdentifierOptions`

***

### withMillisecondOverflow()

> **withMillisecondOverflow**(`behavior`): `IClockedRandomizedDrivenIdentifierOptions`

What `"uuid7"` and `"ulid"` do once a millisecond holds more ids than their random part
counts: `"advance"` (default) moves to the next millisecond, `"throw"` throws a `RangeError`.

#### Parameters

##### behavior

[`MillisecondOverflowBehavior`](../../index/type-aliases/MillisecondOverflowBehavior.md)

#### Returns

`IClockedRandomizedDrivenIdentifierOptions`

***

### withRandomSource()

> **withRandomSource**(`source`): `IClockedRandomizedDrivenIdentifierOptions`

Draws random words from `source`, little-endian, each id's words in one `generateBytes`
call: `"uuid4"`, `"nanoId"` and `"randomId"` alone, every kind with `withClock()` too. The
same type as random's and cryptography's `drive.withSource()`. Ids are only as unguessable as `source`.

#### Parameters

##### source

`IRandomByteGenerator$1`

#### Returns

`IClockedRandomizedDrivenIdentifierOptions`
