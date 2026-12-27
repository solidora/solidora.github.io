[@solidora/process](../../index.md) / [index](../index.md) / createProcessProvider

# Function: createProcessProvider()

> **createProcessProvider**(`program`, `args?`, `configuration?`): [`IProviderBuilder`](../interfaces/IProviderBuilder.md)\<[`IProcessProvider`](../interfaces/IProcessProvider.md)\>

Starts building the provider of one program, already configured:
`createProcessProvider("node", ["server.js", "--port", "80"]).asNative().create()`. `program` is
a name or a path. There is no shell: the arguments reach it exactly as given.

## Parameters

### program

`string`

### args?

readonly `string`[]

### configuration?

[`ProcessConfiguration`](../type-aliases/ProcessConfiguration.md)

## Returns

[`IProviderBuilder`](../interfaces/IProviderBuilder.md)\<[`IProcessProvider`](../interfaces/IProcessProvider.md)\>

## Throws

If any of it is invalid.
