[@solidora/process](../../index.md) / [deterministic](../index.md) / IInputEvent

# Interface: IInputEvent

Waits until exactly this is received, even in several pieces. Anything else throws.

## Properties

### input

> `readonly` **input**: [`ProcessContent`](../../index/type-aliases/ProcessContent.md)

What must be received, after what the previous events received.
