[@solidora/time](../../index.md) / [index](../index.md) / IMoveOptions

# Interface: IMoveOptions

How a clock move happens.

## Properties

### as?

> `optional` **as?**: `MoveKind`

`"flow"` (default): time passes; `"sleep"`: overdue timers fire once; `"snap"`: only the wall clock moves.

***

### monotonic?

> `optional` **monotonic?**: `MonotonicKind`

Defaults to `"paused"` for `"snap"`, `"running"` otherwise; only `"sleep"` accepts either.
