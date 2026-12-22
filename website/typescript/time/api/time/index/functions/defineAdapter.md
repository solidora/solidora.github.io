[@solidora/time](../../index.md) / [index](../index.md) / defineAdapter

# Function: defineAdapter()

> **defineAdapter**\<`TDate`\>(`library`): [`IAdapter`](../interfaces/IAdapter.md)\<`TDate`\>

Makes an adapter for a timezone-aware date library, for `createTimeProvider()` from
`@solidora/time` and `@solidora/time/deterministic` alike.

## Type Parameters

### TDate

`TDate`

## Parameters

### library

[`IDateLibrary`](../interfaces/IDateLibrary.md)\<`TDate`\>

## Returns

[`IAdapter`](../interfaces/IAdapter.md)\<`TDate`\>

## Throws

If a member of [IDateLibrary](../interfaces/IDateLibrary.md) other than `calendarScheme` is missing.
