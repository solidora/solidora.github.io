[@solidora/process](../../index.md) / [deterministic](../index.md) / createProcessProvider

# Function: createProcessProvider()

> **createProcessProvider**(`program`, `args?`): [`IDeterministicProcessProviderBuilder`](../interfaces/IDeterministicProcessProviderBuilder.md)

Starts building the provider of one program, which does what a test declares:
`createProcessProvider("fakeServer").asArranged(...).create()`. `program` and `args` only fill
the properties of the same names.

## Parameters

### program

`string`

### args?

readonly `string`[]

## Returns

[`IDeterministicProcessProviderBuilder`](../interfaces/IDeterministicProcessProviderBuilder.md)

## Throws

If any of it is invalid.
