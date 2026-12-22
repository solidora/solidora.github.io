[@solidora/time](../../index.md) / [deterministic](../index.md) / IDeterministicTimeProvider

# Interface: IDeterministicTimeProvider\<TDate\>

Public facade of a deterministic timezone-aware time provider.

## Extends

- `IDisposable`
- `IHasAbortSignal`
- `IWithClock`\<[`IClock`](../../index/interfaces/IClock.md)\<`TDate`\>\>
- `IWithDeterministicScheduler`
- `IWithConverter`\<[`IConverter`](../../index/interfaces/IConverter.md)\<`TDate`\>\>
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

> **get** **scheduler**(): [`IDeterministicScheduler`](IDeterministicScheduler.md)

Get the current deterministic scheduler.

##### Returns

[`IDeterministicScheduler`](IDeterministicScheduler.md)

#### Inherited from

`IWithDeterministicScheduler.scheduler`

***

### timings

#### Get Signature

> **get** **timings**(): [`ITimings`](../../index/interfaces/ITimings.md)

Get the current timings.

##### Returns

[`ITimings`](../../index/interfaces/ITimings.md)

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
