[@solidora/time](../../index.md) / [index](../index.md) / toMonotonic

# Function: toMonotonic()

> **toMonotonic**(`instantSpec`): [`MonotonicMilliseconds`](../type-aliases/MonotonicMilliseconds.md)

Converts a spec to branded monotonic milliseconds.

## Parameters

### instantSpec

[`IEpochInstantSpec`](../interfaces/IEpochInstantSpec.md)

The timeline instant spec.

## Returns

[`MonotonicMilliseconds`](../type-aliases/MonotonicMilliseconds.md)

A branded `MonotonicMilliseconds`.

## Throws

If a field is negative or the total is not finite.
