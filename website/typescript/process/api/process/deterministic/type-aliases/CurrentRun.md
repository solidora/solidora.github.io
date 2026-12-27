[@solidora/process](../../index.md) / [deterministic](../index.md) / CurrentRun

# Type Alias: CurrentRun\<TEvent\>

> **CurrentRun**\<`TEvent`\> = [`IWholeCurrentRun`](../interfaces/IWholeCurrentRun.md) \| [`ISequencedCurrentRun`](../interfaces/ISequencedCurrentRun.md)\<`TEvent`\>

What our own program receives. What it prints and its exit code come from the code under test.

## Type Parameters

### TEvent

`TEvent` = [`ProcessEvent`](ProcessEvent.md)
