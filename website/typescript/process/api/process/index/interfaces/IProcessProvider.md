[@solidora/process](../../index.md) / [index](../index.md) / IProcessProvider

# Interface: IProcessProvider

Runs programs: the same operations in every mode.

## Extends

- [`IProcessRunner`](IProcessRunner.md)
- [`IProcessStreamRunner`](IProcessStreamRunner.md)

## Properties

### run

> `readonly` **run**: \<`TOptions`\>(`program`, `args?`, `options?`) => `Promise`\<[`ProcessRunResult`](../type-aliases/ProcessRunResult.md)\<`TOptions`\>\>

Runs a program and waits for its end: `await process.run("git", ["status"])`. It runs without a
shell, so its arguments reach it exactly as given. Any exit code is a result, not an error.

#### Type Parameters

##### TOptions

`TOptions` *extends* [`IProcessRunOptions`](IProcessRunOptions.md) = `Record`\<`never`, `never`\>

#### Parameters

##### program

`string`

##### args?

readonly `string`[]

##### options?

[`Exactly`](../type-aliases/Exactly.md)\<`TOptions`, [`IProcessRunOptions`](IProcessRunOptions.md)\>

#### Returns

`Promise`\<[`ProcessRunResult`](../type-aliases/ProcessRunResult.md)\<`TOptions`\>\>

#### Throws

If the program can't be started.

#### Inherited from

[`IProcessRunner`](IProcessRunner.md).[`run`](IProcessRunner.md#run)

***

### streamRun

> `readonly` **streamRun**: \<`TOptions`\>(`program`, `args?`, `options?`) => [`RunningProcess`](../type-aliases/RunningProcess.md)\<`TOptions`\>

Starts a program at once, to follow it while it runs:
`await using build = process.streamRun("npm", ["run", "build"])`. If it can't be started,
`waitForExit` and the loops on its outputs throw a `ProcessError`, not `streamRun` itself.

#### Type Parameters

##### TOptions

`TOptions` *extends* [`IProcessStreamRunOptions`](IProcessStreamRunOptions.md) = `Record`\<`never`, `never`\>

#### Parameters

##### program

`string`

##### args?

readonly `string`[]

##### options?

[`Exactly`](../type-aliases/Exactly.md)\<`TOptions`, [`IProcessStreamRunOptions`](IProcessStreamRunOptions.md)\>

#### Returns

[`RunningProcess`](../type-aliases/RunningProcess.md)\<`TOptions`\>

#### Inherited from

[`IProcessStreamRunner`](IProcessStreamRunner.md).[`streamRun`](IProcessStreamRunner.md#streamrun)
