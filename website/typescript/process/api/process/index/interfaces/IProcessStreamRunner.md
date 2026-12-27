[@solidora/process](../../index.md) / [index](../index.md) / IProcessStreamRunner

# Interface: IProcessStreamRunner

Runs programs piece by piece.

## Extended by

- [`IProcessRunnerProvider`](IProcessRunnerProvider.md)

## Properties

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
