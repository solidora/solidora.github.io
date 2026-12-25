[@solidora/process](../../index.md) / [index](../index.md) / INativeProcessProviderBuilder

# Interface: INativeProcessProviderBuilder

Builds a native process provider.

## Methods

### create()

> **create**(): [`IProcessProvider`](IProcessProvider.md)

Builds the process provider.

#### Returns

[`IProcessProvider`](IProcessProvider.md)

#### Throws

If the runtime has no `node:child_process`, as browsers.
