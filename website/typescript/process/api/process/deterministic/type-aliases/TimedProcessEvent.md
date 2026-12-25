[@solidora/process](../../index.md) / [deterministic](../index.md) / TimedProcessEvent

# Type Alias: TimedProcessEvent

> **TimedProcessEvent** = [`ProcessEvent`](ProcessEvent.md) \| [`IDelayEvent`](../interfaces/IDelayEvent.md) & \{ readonly \[K in "input" \| "signal" \| "output" \| "errorOutput"\]?: never \}

The same, or a delay: only once `withTimeSource()` was called.
