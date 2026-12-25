[@solidora/process](../../index.md) / [index](../index.md) / ProcessRunResult

# Type Alias: ProcessRunResult\<TOptions\>

> **ProcessRunResult**\<`TOptions`\> = [`IProcessExit`](../interfaces/IProcessExit.md) & [`Collected`](Collected.md)\<`TOptions`, `"output"`, [`ProcessFormats`](../interfaces/ProcessFormats.md)\[`FormatOf`\<`TOptions`\> & [`ProcessFormat`](ProcessFormat.md)\]\> & [`Collected`](Collected.md)\<`TOptions`, `"errorOutput"`, [`ProcessFormats`](../interfaces/ProcessFormats.md)\[`FormatOf`\<`TOptions`\> & [`ProcessFormat`](ProcessFormat.md)\]\>

What `run` gives: `output` and `errorOutput` are there unless the options send them elsewhere.

## Type Parameters

### TOptions

`TOptions` = `unknown`
