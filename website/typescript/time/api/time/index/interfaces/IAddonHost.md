[@solidora/time](../../index.md) / [index](../index.md) / IAddonHost

# Interface: IAddonHost\<TDate\>

What an addon may use of the time provider it is attached to.

## Extended by

- [`IDeterministicAddonHost`](../../deterministic/interfaces/IDeterministicAddonHost.md)

## Type Parameters

### TDate

`TDate`

## Properties

### calendarScheme

> `readonly` **calendarScheme**: [`ICalendarScheme`](ICalendarScheme.md)\<`TDate`\>

***

### clock

> `readonly` **clock**: `IUtcOnlyClock`\<`TDate`\> \| [`IClock`](IClock.md)\<`TDate`\>

The provider's clock; `IClock` when its adapter supports local time.

***

### microtasks

> `readonly` **microtasks**: [`IMicrotasks`](IMicrotasks.md)

***

### timers

> `readonly` **timers**: [`ITimers`](ITimers.md)

***

### timings

> `readonly` **timings**: [`ITimings`](ITimings.md)

## Methods

### assertIsNotDisposed()

> **assertIsNotDisposed**(): `void`

#### Returns

`void`

#### Throws

If the provider is disposed.
