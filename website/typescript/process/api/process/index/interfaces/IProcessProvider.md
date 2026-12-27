[@solidora/process](../../index.md) / [index](../index.md) / IProcessProvider

# Interface: IProcessProvider

One program with its arguments, already configured: the code that receives it only runs it. The
same operations in every mode.

## Properties

### args

> `readonly` **args**: readonly `string`[]

The arguments that it was created with, e.g. for a message.

***

### program

> `readonly` **program**: `string`

The name or the path that it was created with, e.g. for a message.

***

### run

> `readonly` **run**: \<`TOptions`\>(`options?`) => `Promise`\<[`ProcessRunResult`](../type-aliases/ProcessRunResult.md)\<`TOptions`\>\>

Runs the program and waits for its end: `await formatter.run()`. Any exit code is a result, not
an error.

#### Type Parameters

##### TOptions

`TOptions` *extends* [`ProcessCallOptions`](../type-aliases/ProcessCallOptions.md)\<[`IProcessRunOptions`](IProcessRunOptions.md)\> = `Record`\<`never`, `never`\>

#### Parameters

##### options?

[`Exactly`](../type-aliases/Exactly.md)\<`TOptions`, [`ProcessCallOptions`](../type-aliases/ProcessCallOptions.md)\<[`IProcessRunOptions`](IProcessRunOptions.md)\>\>

#### Returns

`Promise`\<[`ProcessRunResult`](../type-aliases/ProcessRunResult.md)\<`TOptions`\>\>

#### Throws

If the program can't be started.

***

### streamRun

> `readonly` **streamRun**: \<`TOptions`\>(`options?`) => `Promise`\<[`RunningProcess`](../type-aliases/RunningProcess.md)\<`TOptions`\>\>

Starts the program, to follow it while it runs: `await using running = await server.streamRun()`.
Waits for its start only: `waitForExit` waits for its end.

#### Type Parameters

##### TOptions

`TOptions` *extends* [`ProcessCallOptions`](../type-aliases/ProcessCallOptions.md)\<[`IProcessStreamRunOptions`](IProcessStreamRunOptions.md)\> = `Record`\<`never`, `never`\>

#### Parameters

##### options?

[`Exactly`](../type-aliases/Exactly.md)\<`TOptions`, [`ProcessCallOptions`](../type-aliases/ProcessCallOptions.md)\<[`IProcessStreamRunOptions`](IProcessStreamRunOptions.md)\>\>

#### Returns

`Promise`\<[`RunningProcess`](../type-aliases/RunningProcess.md)\<`TOptions`\>\>

#### Throws

If the program can't be started.
