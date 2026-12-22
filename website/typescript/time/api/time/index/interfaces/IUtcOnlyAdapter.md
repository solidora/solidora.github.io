[@solidora/time](../../index.md) / [index](../index.md) / IUtcOnlyAdapter

# Interface: IUtcOnlyAdapter\<TDate\>

An adapter for a UTC-only date library; made by [defineUtcOnlyAdapter](../functions/defineUtcOnlyAdapter.md).

## Type Parameters

### TDate

`TDate`

## Properties

### library

> `readonly` **library**: [`IUtcDateLibrary`](IUtcDateLibrary.md)\<`TDate`\>

The date library.

***

### supportsLocalTime

> `readonly` **supportsLocalTime**: `false`

Whether the adapter supports timezones and local time.
