[@solidora/time](../../index.md) / [index](../index.md) / defineUtcOnlyAdapter

# Function: defineUtcOnlyAdapter()

> **defineUtcOnlyAdapter**\<`TDate`\>(`library`): [`IUtcOnlyAdapter`](../interfaces/IUtcOnlyAdapter.md)\<`TDate`\>

Makes an adapter for a UTC-only date library, for `createTimeProvider()` from
`@solidora/time` and `@solidora/time/deterministic` alike.

## Type Parameters

### TDate

`TDate`

## Parameters

### library

[`IUtcDateLibrary`](../interfaces/IUtcDateLibrary.md)\<`TDate`\>

## Returns

[`IUtcOnlyAdapter`](../interfaces/IUtcOnlyAdapter.md)\<`TDate`\>

## Throws

If a member of [IUtcDateLibrary](../interfaces/IUtcDateLibrary.md) other than `calendarScheme` is missing.
