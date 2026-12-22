[@solidora/time](../../index.md) / [index](../index.md) / IClock

# Interface: IClock\<TDate\>

A clock exposing UTC and local time.

## Extends

- `IUtcOnlyClock`\<`TDate`\>
- `ILocalOnlyClock`\<`TDate`\>

## Type Parameters

### TDate

`TDate`

## Properties

### monotonicOrigin

> `readonly` **monotonicOrigin**: [`EpochMilliseconds`](../type-aliases/EpochMilliseconds.md)

The Unix timestamp corresponding to [monotonicNow](#monotonicnow) = `0`.

#### Inherited from

`IUtcOnlyClock.monotonicOrigin`

## Accessors

### timezone

#### Get Signature

> **get** **timezone**(): `string`

Returns the current local timezone.

##### Returns

`string`

The current timezone.

#### Inherited from

`ILocalOnlyClock.timezone`

## Methods

### hostTimezone()

> **hostTimezone**(): `string`

Returns the host timezone.

#### Returns

`string`

The host timezone.

#### Inherited from

`ILocalOnlyClock.hostTimezone`

***

### localNow()

> **localNow**(): `TDate`

Returns the current local time.

#### Returns

`TDate`

#### Inherited from

`ILocalOnlyClock.localNow`

***

### monotonicNow()

> **monotonicNow**(): [`MonotonicMilliseconds`](../type-aliases/MonotonicMilliseconds.md)

Returns milliseconds since [monotonicOrigin](#monotonicorigin).

#### Returns

[`MonotonicMilliseconds`](../type-aliases/MonotonicMilliseconds.md)

#### Inherited from

`IUtcOnlyClock.monotonicNow`

***

### timestampNow()

> **timestampNow**(): [`EpochMilliseconds`](../type-aliases/EpochMilliseconds.md)

Returns the current timestamp without side effects.

#### Returns

[`EpochMilliseconds`](../type-aliases/EpochMilliseconds.md)

#### Inherited from

`IUtcOnlyClock.timestampNow`

***

### utcNow()

> **utcNow**(): `TDate`

Returns the current UTC time.

#### Returns

`TDate`

#### Inherited from

`IUtcOnlyClock.utcNow`

***

### withTimezone()

> **withTimezone**(`timezone`): `this`

Redefines the local timezone.

#### Parameters

##### timezone

`string`

The new timezone.

#### Returns

`this`

#### Inherited from

`ILocalOnlyClock.withTimezone`
