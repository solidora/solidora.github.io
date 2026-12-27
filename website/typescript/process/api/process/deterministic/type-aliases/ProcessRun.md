[@solidora/process](../../index.md) / [deterministic](../index.md) / ProcessRun

# Type Alias: ProcessRun\<TEvent\>

> **ProcessRun**\<`TEvent`\> = `Omit`\<[`IWholeArrangedRun`](../interfaces/IWholeArrangedRun.md), `"args"`\> & `object` \| `Omit`\<[`ISequencedArrangedRun`](../interfaces/ISequencedArrangedRun.md)\<`TEvent`\>, `"args"`\> & `object`

One run of a program whose arguments are already known: the same, without `args`.

## Type Parameters

### TEvent

`TEvent` = [`ProcessEvent`](ProcessEvent.md)
