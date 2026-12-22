[@solidora/time](../../index.md) / [deterministic](../index.md) / IDeterministicAddonHost

# Interface: IDeterministicAddonHost\<TDate\>

What an addon may use of a deterministic time provider.

## Extends

- [`IAddonHost`](../../index/interfaces/IAddonHost.md)\<`TDate`\>

## Type Parameters

### TDate

`TDate`

## Properties

### calendarScheme

> `readonly` **calendarScheme**: [`ICalendarScheme`](../../index/interfaces/ICalendarScheme.md)\<`TDate`\>

#### Inherited from

[`IAddonHost`](../../index/interfaces/IAddonHost.md).[`calendarScheme`](../../index/interfaces/IAddonHost.md#calendarscheme)

***

### clock

> `readonly` **clock**: `IUtcOnlyClock`\<`TDate`\> \| [`IClock`](../../index/interfaces/IClock.md)\<`TDate`\>

The provider's clock; `IClock` when its adapter supports local time.

#### Inherited from

[`IAddonHost`](../../index/interfaces/IAddonHost.md).[`clock`](../../index/interfaces/IAddonHost.md#clock)

***

### microtasks

> `readonly` **microtasks**: [`IMicrotasks`](../../index/interfaces/IMicrotasks.md)

#### Inherited from

[`IAddonHost`](../../index/interfaces/IAddonHost.md).[`microtasks`](../../index/interfaces/IAddonHost.md#microtasks)

***

### timers

> `readonly` **timers**: [`ITimers`](../../index/interfaces/ITimers.md)

#### Inherited from

[`IAddonHost`](../../index/interfaces/IAddonHost.md).[`timers`](../../index/interfaces/IAddonHost.md#timers)

***

### timings

> `readonly` **timings**: [`ITimings`](../../index/interfaces/ITimings.md)

#### Inherited from

[`IAddonHost`](../../index/interfaces/IAddonHost.md).[`timings`](../../index/interfaces/IAddonHost.md#timings)

## Methods

### assertIsNotDisposed()

> **assertIsNotDisposed**(): `void`

#### Returns

`void`

#### Throws

If the provider is disposed.

#### Inherited from

[`IAddonHost`](../../index/interfaces/IAddonHost.md).[`assertIsNotDisposed`](../../index/interfaces/IAddonHost.md#assertisnotdisposed)

***

### createQueue()

> **createQueue**(): [`IAddonQueue`](IAddonQueue.md)

Creates a queue only the caller can reach.

#### Returns

[`IAddonQueue`](IAddonQueue.md)
