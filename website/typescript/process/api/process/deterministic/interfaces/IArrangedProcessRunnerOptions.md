[@solidora/process](../../index.md) / [deterministic](../index.md) / IArrangedProcessRunnerOptions

# Interface: IArrangedProcessRunnerOptions\<TEvent\>

What several programs do, for `createProcessRunnerProvider()`.

## Type Parameters

### TEvent

`TEvent` = [`ProcessEvent`](../type-aliases/ProcessEvent.md)

## Methods

### forProcess()

> **forProcess**(`program`, `configure`): `IArrangedProcessRunnerOptions`\<`TEvent`\>

Declares what one program does, e.g.
`forProcess("git", (git) => git.withFixedRun({ output: "clean" }))`. Running a program that
was not declared throws: a test never starts a real one.

#### Parameters

##### program

`string`

##### configure

(`runs`) => [`IDeclaredArrangedRunsOptions`](IDeclaredArrangedRunsOptions.md)

#### Returns

`IArrangedProcessRunnerOptions`\<`TEvent`\>

#### Throws

If `program` is invalid or was already declared, or `configure` is not a
function declaring what it does.

***

### withFilesystemSource()

> **withFilesystemSource**(`filesystem`): `IArrangedProcessRunnerOptions`\<`TEvent`\>

Where every `path` is read and written. Without it, a call with a `path` throws. The last call
wins.

#### Parameters

##### filesystem

[`IProcessFilesystem`](IProcessFilesystem.md)

#### Returns

`IArrangedProcessRunnerOptions`\<`TEvent`\>

#### Throws

If `filesystem` has no `file.streamRead` and `file.streamWrite`.

***

### withTimeSource()

> **withTimeSource**(`time`): `IArrangedProcessRunnerOptions`\<[`TimedProcessEvent`](../type-aliases/TimedProcessEvent.md)\>

What makes every `delay` pass: the test moves its clock. To be called before the
`forProcess()` that use a `delay`, which don't compile otherwise. The last call wins.

#### Parameters

##### time

[`IProcessTimeSource`](IProcessTimeSource.md)

#### Returns

`IArrangedProcessRunnerOptions`\<[`TimedProcessEvent`](../type-aliases/TimedProcessEvent.md)\>

#### Throws

If `time` has no `scheduler.timers.wait`.
