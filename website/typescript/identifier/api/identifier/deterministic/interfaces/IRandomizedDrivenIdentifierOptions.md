[@solidora/identifier](../../index.md) / [deterministic](../index.md) / IRandomizedDrivenIdentifierOptions

# Interface: IRandomizedDrivenIdentifierOptions

`asDrivenBy()`'s options with a random source only: `"uuid4"`, `"nanoId"` and `"randomId"`.

## Properties

### \[drivenState\]?

> `readonly` `optional` **\[drivenState\]?**: `"randomized"`

Type-only mark: never set at runtime.

## Methods

### withClock()

> **withClock**(`clock`): [`IClockedRandomizedDrivenIdentifierOptions`](IClockedRandomizedDrivenIdentifierOptions.md)

Reads the time from `clock`, once per time-based id: `"timestampSequenceId"` alone, every
kind with `withRandomSource()` too.

#### Parameters

##### clock

[`ITimestampClock`](../../index/interfaces/ITimestampClock.md)

#### Returns

[`IClockedRandomizedDrivenIdentifierOptions`](IClockedRandomizedDrivenIdentifierOptions.md)

***

### withRandomSource()

> **withRandomSource**(`source`): `IRandomizedDrivenIdentifierOptions`

Draws random words from `source`, little-endian, each id's words in one `generateBytes`
call: `"uuid4"`, `"nanoId"` and `"randomId"` alone, every kind with `withClock()` too. The
same type as random's and cryptography's `drive.withSource()`. Ids are only as unguessable as `source`.

#### Parameters

##### source

`IRandomByteGenerator$1`

#### Returns

`IRandomizedDrivenIdentifierOptions`
