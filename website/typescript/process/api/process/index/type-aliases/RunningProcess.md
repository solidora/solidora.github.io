[@solidora/process](../../index.md) / [index](../index.md) / RunningProcess

# Type Alias: RunningProcess\<TOptions\>

> **RunningProcess**\<`TOptions`\> = [`IRunningProcess`](../interfaces/IRunningProcess.md) & [`Collected`](Collected.md)\<`TOptions`, `"output"`, [`IDisposableStream`](../interfaces/IDisposableStream.md)\<[`ProcessStreamFormats`](../interfaces/ProcessStreamFormats.md)\[`FormatOf`\<`TOptions`\> & [`ProcessStreamFormat`](ProcessStreamFormat.md)\]\>\> & [`Collected`](Collected.md)\<`TOptions`, `"errorOutput"`, [`IDisposableStream`](../interfaces/IDisposableStream.md)\<[`ProcessStreamFormats`](../interfaces/ProcessStreamFormats.md)\[`FormatOf`\<`TOptions`\> & [`ProcessStreamFormat`](ProcessStreamFormat.md)\]\>\>

What `streamRun` gives: `output` and `errorOutput` are there unless the options send them
elsewhere. Each can be read once. What the program prints is kept in memory until the first
piece is read, so an output that nobody reads never blocks the program.

## Type Parameters

### TOptions

`TOptions` = `unknown`
