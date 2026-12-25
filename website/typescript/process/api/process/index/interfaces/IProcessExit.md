[@solidora/process](../../index.md) / [index](../index.md) / IProcessExit

# Interface: IProcessExit

How a program ended.

## Properties

### exitCode

> `readonly` **exitCode**: `number`

0 is success, by convention. A program that a signal ended gives 128 + the number of the
signal, as in a shell: 143 when it was terminated.
