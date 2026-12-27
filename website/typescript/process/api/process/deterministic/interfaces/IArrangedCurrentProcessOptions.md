[@solidora/process](../../index.md) / [deterministic](../index.md) / IArrangedCurrentProcessOptions

# Interface: IArrangedCurrentProcessOptions\<TEvent\>

What our own program receives, for `createCurrentProcessProvider()`.

## Extends

- [`ICurrentRunOptions`](ICurrentRunOptions.md)\<`TEvent`\>

## Type Parameters

### TEvent

`TEvent` = [`ProcessEvent`](../type-aliases/ProcessEvent.md)

## Properties

### \[currentRunState\]?

> `readonly` `optional` **\[currentRunState\]?**: `"none"`

Type-only mark: declaring nothing doesn't compile.

#### Inherited from

[`ICurrentRunOptions`](ICurrentRunOptions.md).[`[currentRunState]`](ICurrentRunOptions.md#currentrunstate)

## Methods

### withFixedRun()

> **withFixedRun**(`run`): [`IDeclaredCurrentRunOptions`](IDeclaredCurrentRunOptions.md)

The run of our own program. A provider has only one: create another provider for another run.

#### Parameters

##### run

[`CurrentRun`](../type-aliases/CurrentRun.md)\<`TEvent`\>

#### Returns

[`IDeclaredCurrentRunOptions`](IDeclaredCurrentRunOptions.md)

#### Throws

If `run` is invalid.

#### Inherited from

[`ICurrentRunOptions`](ICurrentRunOptions.md).[`withFixedRun`](ICurrentRunOptions.md#withfixedrun)

***

### withTimeSource()

> **withTimeSource**(`time`): `IArrangedCurrentProcessOptions`\<[`TimedProcessEvent`](../type-aliases/TimedProcessEvent.md)\>

What makes every `delay` pass: the test moves its clock. To be called before the run, which
doesn't compile with a `delay` otherwise. The last call wins.

#### Parameters

##### time

[`IProcessTimeSource`](IProcessTimeSource.md)

#### Returns

`IArrangedCurrentProcessOptions`\<[`TimedProcessEvent`](../type-aliases/TimedProcessEvent.md)\>

#### Throws

If `time` has no `scheduler.timers.wait`.
