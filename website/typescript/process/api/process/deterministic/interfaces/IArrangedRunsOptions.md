[@solidora/process](../../index.md) / [deterministic](../index.md) / IArrangedRunsOptions

# Interface: IArrangedRunsOptions\<TEvent\>

What a program does: fixed runs, a sequence of runs, or a failure. Never two of them.

## Type Parameters

### TEvent

`TEvent` = [`ProcessEvent`](../type-aliases/ProcessEvent.md)

## Properties

### \[runsState\]?

> `readonly` `optional` **\[runsState\]?**: `"none"`

Type-only mark: a program with nothing declared doesn't compile.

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

***

### withFixedRun()

> **withFixedRun**(`run`): [`IFixedArrangedRunsOptions`](IFixedArrangedRunsOptions.md)\<`TEvent`\>

The run of every call that matches its `args` and `input`, in any order. Can be called several
times: a run with `args` comes before one without, then the last declared wins.

#### Parameters

##### run

[`ArrangedRun`](../type-aliases/ArrangedRun.md)\<`TEvent`\>

#### Returns

[`IFixedArrangedRunsOptions`](IFixedArrangedRunsOptions.md)\<`TEvent`\>

#### Throws

If `run` is invalid.

***

### withRunSequence()

> **withRunSequence**(`runs`, `options?`): [`IDeclaredArrangedRunsOptions`](IDeclaredArrangedRunsOptions.md)

One run per call, in order. A call with other `args` or another `input` throws.

#### Parameters

##### runs

readonly [`ArrangedRun`](../type-aliases/ArrangedRun.md)\<`TEvent`\>[]

##### options?

`any`

#### Returns

[`IDeclaredArrangedRunsOptions`](IDeclaredArrangedRunsOptions.md)

#### Throws

If a run or an option is invalid.

#### Throws

If `runs` is empty and `whenExhausted` is `"cycle"` or `"repeatLast"`.
