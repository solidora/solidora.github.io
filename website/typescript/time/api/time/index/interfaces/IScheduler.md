[@solidora/time](../../index.md) / [index](../index.md) / IScheduler

# Interface: IScheduler

Schedules timers and microtasks.

## Extends

- `IWithTimers`
- `IWithMicrotasks`

## Accessors

### microtasks

#### Get Signature

> **get** **microtasks**(): [`IMicrotasks`](IMicrotasks.md)

Get the current microtasks.

##### Returns

[`IMicrotasks`](IMicrotasks.md)

#### Inherited from

`IWithMicrotasks.microtasks`

***

### timers

#### Get Signature

> **get** **timers**(): [`ITimers`](ITimers.md)

Get the current timers.

##### Returns

[`ITimers`](ITimers.md)

#### Inherited from

`IWithTimers.timers`
