[@solidora/process](../../index.md) / [index](../index.md) / ProcessConfiguration

# Type Alias: ProcessConfiguration

> **ProcessConfiguration** = `Pick`\<[`IProcessOptions`](../interfaces/IProcessOptions.md), `"currentDirectory"` \| `"environmentVariables"`\>

What surrounds a program: where it runs, and its environment variables. Whoever creates an
`IProcessProvider` chooses it, with the program and its arguments.
