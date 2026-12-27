[@solidora/process](../../index.md) / [deterministic](../index.md) / IArrangedProcessOptions

# Interface: IArrangedProcessOptions\<TEvent\>

What one program does, for `createProcessProvider()`. With a time source, `TEvent` includes delays.

## Extends

- [`IArrangedRunsOptions`](IArrangedRunsOptions.md)\<[`ProcessRun`](../type-aliases/ProcessRun.md)\<`TEvent`\>\>

## Type Parameters

### TEvent

`TEvent` = [`ProcessEvent`](../type-aliases/ProcessEvent.md)

## Properties

### \[runsState\]?

> `readonly` `optional` **\[runsState\]?**: `"none"`

Type-only mark: a program with nothing declared doesn't compile.

#### Inherited from

[`IArrangedRunsOptions`](IArrangedRunsOptions.md).[`[runsState]`](IArrangedRunsOptions.md#runsstate)

## Methods

### withFailure()

> **withFailure**(`reason`): [`IDeclaredArrangedRunsOptions`](IDeclaredArrangedRunsOptions.md)

The program can't be started: every call throws a `ProcessError` with this reason.

#### Parameters

##### reason

[`ProcessErrorReason`](../../index/type-aliases/ProcessErrorReason.md)

#### Returns

[`IDeclaredArrangedRunsOptions`](IDeclaredArrangedRunsOptions.md)

#### Throws

If `reason` is not one of a `ProcessError`.

#### Inherited from

[`IArrangedRunsOptions`](IArrangedRunsOptions.md).[`withFailure`](IArrangedRunsOptions.md#withfailure)

***

### withFilesystemSource()

> **withFilesystemSource**(`filesystem`): `IArrangedProcessOptions`\<`TEvent`\>

Where every `path` is read and written. Without it, a call with a `path` throws. To be called
before the runs. The last call wins.

#### Parameters

##### filesystem

[`IProcessFilesystem`](IProcessFilesystem.md)

#### Returns

`IArrangedProcessOptions`\<`TEvent`\>

#### Throws

If `filesystem` has no `file.streamRead` and `file.streamWrite`.

***

### withFixedRun()

> **withFixedRun**(`run`): [`IFixedArrangedRunsOptions`](IFixedArrangedRunsOptions.md)\<[`ProcessRun`](../type-aliases/ProcessRun.md)\<`TEvent`\>\>

The run of every call that matches its `args` and `input`, in any order. Can be called several
times: a run with `args` comes before one without, then the last declared wins.

#### Parameters

##### run

[`ProcessRun`](../type-aliases/ProcessRun.md)

#### Returns

[`IFixedArrangedRunsOptions`](IFixedArrangedRunsOptions.md)\<[`ProcessRun`](../type-aliases/ProcessRun.md)\<`TEvent`\>\>

#### Throws

If `run` is invalid.

#### Inherited from

[`IArrangedRunsOptions`](IArrangedRunsOptions.md).[`withFixedRun`](IArrangedRunsOptions.md#withfixedrun)

***

### withRunSequence()

> **withRunSequence**(`runs`, `options?`): [`IDeclaredArrangedRunsOptions`](IDeclaredArrangedRunsOptions.md)

One run per call, in order. A call with other `args` or another `input` throws.

#### Parameters

##### runs

readonly [`ProcessRun`](../type-aliases/ProcessRun.md)\<`TEvent`\>[]

##### options?

`any`

#### Returns

[`IDeclaredArrangedRunsOptions`](IDeclaredArrangedRunsOptions.md)

#### Throws

If a run or an option is invalid.

#### Throws

If `runs` is empty and `whenExhausted` is `"cycle"` or `"repeatLast"`.

#### Inherited from

[`IArrangedRunsOptions`](IArrangedRunsOptions.md).[`withRunSequence`](IArrangedRunsOptions.md#withrunsequence)

***

### withTimeSource()

> **withTimeSource**(`time`): `IArrangedProcessOptions`\<[`TimedProcessEvent`](../type-aliases/TimedProcessEvent.md)\>

What makes every `delay` pass: the test moves its clock. To be called before the runs that use
a `delay`, which don't compile otherwise. The last call wins.

#### Parameters

##### time

[`IProcessTimeSource`](IProcessTimeSource.md)

#### Returns

`IArrangedProcessOptions`\<[`TimedProcessEvent`](../type-aliases/TimedProcessEvent.md)\>

#### Throws

If `time` has no `scheduler.timers.wait`.
