[@solidora/logger](../../index.md) / [index](../index.md) / LogCallback

# Type Alias: LogCallback

> **LogCallback** = (`message`, `data`) => `void`

Receives each message of one level. `data` is `undefined` when the call gave none.

It runs inside the call to the logger, so `new Error().stack` leads back to the code that
logged. What it returns is ignored, a promise included; what it throws reaches that code.

## Parameters

### message

`string`

### data

`unknown`

## Returns

`void`
