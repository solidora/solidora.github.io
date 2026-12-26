[@solidora/identifier](../../index.md) / [deterministic](../index.md) / IDrivenIdentifierOptions

# Interface: IDrivenIdentifierOptions

`asDrivenBy()`'s options before any source is set: not creatable yet.

## Properties

### \[drivenState\]?

> `readonly` `optional` **\[drivenState\]?**: `"none"`

Type-only mark: never set at runtime.

## Methods

### withClock()

> **withClock**(`clock`): [`IClockedDrivenIdentifierOptions`](IClockedDrivenIdentifierOptions.md)

Reads the time from `clock`, once per time-based id: `"timestampSequenceId"` alone, every
kind with `withRandomSource()` too.

#### Parameters

##### clock

[`ITimestampClock`](../../index/interfaces/ITimestampClock.md)

#### Returns

[`IClockedDrivenIdentifierOptions`](IClockedDrivenIdentifierOptions.md)

#### Throws

If `clock` has no `timestampNow()` method.

***

### withRandomSource()

> **withRandomSource**(`source`): [`IRandomizedDrivenIdentifierOptions`](IRandomizedDrivenIdentifierOptions.md)

Draws random words from `source`, little-endian, each id's words in one `generateBytes`
call: `"uuid4"`, `"nanoId"` and `"randomId"` alone, every kind with `withClock()` too. The
same type as random's and cryptography's `drive.withSource()`. Ids are only as unguessable as `source`.

#### Parameters

##### source

`IRandomByteGenerator$1`

#### Returns

[`IRandomizedDrivenIdentifierOptions`](IRandomizedDrivenIdentifierOptions.md)

#### Throws

If `source` has no `generateBytes()` method.
