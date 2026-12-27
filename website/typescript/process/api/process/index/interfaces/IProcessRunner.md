[@solidora/process](../../index.md) / [index](../index.md) / IProcessRunner

# Interface: IProcessRunner

Runs programs.

## Extended by

- [`IProcessRunnerProvider`](IProcessRunnerProvider.md)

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
