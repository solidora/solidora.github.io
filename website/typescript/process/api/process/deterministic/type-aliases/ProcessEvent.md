[@solidora/process](../../index.md) / [deterministic](../index.md) / ProcessEvent

# Type Alias: ProcessEvent

> **ProcessEvent** = [`OneOf`](../../index/type-aliases/OneOf.md)\<[`IInputEvent`](../interfaces/IInputEvent.md) \| [`ISignalEvent`](../interfaces/ISignalEvent.md) \| [`IOutputEvent`](../interfaces/IOutputEvent.md) \| [`IErrorOutputEvent`](../interfaces/IErrorOutputEvent.md)\> & `object`

Exactly one thing that happens: the order is only ever the order of the list.

## Type Declaration

### delay?

> `readonly` `optional` **delay?**: `never`
