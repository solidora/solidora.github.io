[@solidora/time](../../index.md) / [index](../index.md) / IAdapter

# Interface: IAdapter\<TDate\>

An adapter for a timezone-aware date library; made by [defineAdapter](../functions/defineAdapter.md).

## Type Parameters

### TDate

`TDate`

## Properties

### library

> `readonly` **library**: [`IDateLibrary`](IDateLibrary.md)\<`TDate`\>

The date library.

***

### supportsLocalTime

> `readonly` **supportsLocalTime**: `true`

Whether the adapter supports timezones and local time.
