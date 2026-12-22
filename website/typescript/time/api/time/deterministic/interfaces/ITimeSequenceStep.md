[@solidora/time](../../index.md) / [deterministic](../index.md) / ITimeSequenceStep

# Interface: ITimeSequenceStep\<TDate\>

A time of an arranged sequence, reached by default with a backward snap or a forward flow.

## Type Parameters

### TDate

`TDate`

## Properties

### as?

> `readonly` `optional` **as?**: `MoveKind`

How the clock reaches it.

***

### time

> `readonly` **time**: `string` \| `number` \| `TDate`

The time to reach.
