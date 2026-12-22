[@solidora/time](../../index.md) / [index](../index.md) / IUtcOnlyTimeProvider

# Interface: IUtcOnlyTimeProvider\<TDate\>

Public facade of a UTC-only time provider.

## Extends

- `IDisposable`
- `IHasAbortSignal`
- `IWithClock`\<`IUtcOnlyClock`\<`TDate`\>\>
- `IWithScheduler`
- `IWithConverter`\<[`IUtcOnlyConverter`](IUtcOnlyConverter.md)\<`TDate`\>\>
- `IWithTimings`

## Type Parameters

### TDate

`TDate`

## Properties

### isDisposed

> `readonly` **isDisposed**: `boolean`

#### Inherited from

`IDisposable.isDisposed`

***

### signal

> `readonly` **signal**: `AbortSignal`

#### Inherited from

`IHasAbortSignal.signal`

## Accessors

### clock

#### Get Signature

> **get** **clock**(): `TClock`

Get the current clock.

##### Returns

`TClock`

#### Inherited from

`IWithClock.clock`

***

### converter

#### Get Signature

> **get** **converter**(): `TConverter`

Get the current converter.

##### Returns

`TConverter`

#### Inherited from

`IWithConverter.converter`

***

### scheduler

#### Get Signature

> **get** **scheduler**(): [`IScheduler`](IScheduler.md)

Get the current scheduler.

##### Returns

[`IScheduler`](IScheduler.md)

#### Inherited from

`IWithScheduler.scheduler`

***

### timings

#### Get Signature

> **get** **timings**(): [`ITimings`](ITimings.md)

Get the current timings.

##### Returns

[`ITimings`](ITimings.md)

#### Inherited from

`IWithTimings.timings`

## Methods

### \[dispose\]()

> **\[dispose\]**(): `void`

#### Returns

`void`

#### Inherited from

`IDisposable.[dispose]`

***

### dispose()

> **dispose**(): `void`

#### Returns

`void`

#### Inherited from

`IDisposable.dispose`
