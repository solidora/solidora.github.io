[@solidora/process](../../index.md) / [index](../index.md) / IProcessRunnerProvider

# Interface: IProcessRunnerProvider

Runs any program, with any arguments: the same operations in every mode.

## Extends

- [`IProcessRunner`](IProcessRunner.md)
- [`IProcessStreamRunner`](IProcessStreamRunner.md)

## Properties

### run

> `readonly` **run**: \<`TOptions`\>(`program`, `args?`, `options?`) => `Promise`\<[`ProcessRunResult`](../type-aliases/ProcessRunResult.md)\<`TOptions`\>\>

Runs a program and waits for its end: `await runner.run("git", ["status"])`. It runs without a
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

> `readonly` **streamRun**: \<`TOptions`\>(`program`, `args?`, `options?`) => `Promise`\<[`RunningProcess`](../type-aliases/RunningProcess.md)\<`TOptions`\>\>

Starts a program, to follow it while it runs:
`const build = await runner.streamRun("npm", ["run", "build"])`. Waits for its start only:
`waitForExit` waits for its end.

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

`Promise`\<[`RunningProcess`](../type-aliases/RunningProcess.md)\<`TOptions`\>\>

#### Throws

If the program can't be started.

#### Inherited from

[`IProcessStreamRunner`](IProcessStreamRunner.md).[`streamRun`](IProcessStreamRunner.md#streamrun)
