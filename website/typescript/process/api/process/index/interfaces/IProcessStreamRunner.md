[@solidora/process](../../index.md) / [index](../index.md) / IProcessStreamRunner

# Interface: IProcessStreamRunner

Runs programs piece by piece.

## Extended by

- [`IProcessProvider`](IProcessProvider.md)

## Properties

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
