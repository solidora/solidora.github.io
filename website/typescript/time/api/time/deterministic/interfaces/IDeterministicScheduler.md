[@solidora/time](../../index.md) / [deterministic](../index.md) / IDeterministicScheduler

# Interface: IDeterministicScheduler

Deterministic scheduler with manual microtask draining.

## Extends

- `IWithDeterministicTimers`
- `IWithDeterministicMicrotasks`

## Accessors

### microtasks

#### Get Signature

> **get** **microtasks**(): [`IDeterministicMicrotasks`](IDeterministicMicrotasks.md)

Get the current deterministic microtasks.

##### Returns

[`IDeterministicMicrotasks`](IDeterministicMicrotasks.md)

#### Inherited from

`IWithDeterministicMicrotasks.microtasks`

***

### timers

#### Get Signature

> **get** **timers**(): [`IDeterministicTimers`](IDeterministicTimers.md)

Get the current deterministic timers.

##### Returns

[`IDeterministicTimers`](IDeterministicTimers.md)

#### Inherited from

`IWithDeterministicTimers.timers`
