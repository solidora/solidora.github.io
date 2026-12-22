[@solidora/time-addon-idle](../../index.md) / [index](../index.md) / IIdleDeadline

# Interface: IIdleDeadline

Passed to an idle callback, like the native `IdleDeadline`.

## Properties

### didTimeout

> `readonly` **didTimeout**: `boolean`

Whether the callback runs because its `timeout` elapsed.

## Methods

### timeRemaining()

> **timeRemaining**(): `number`

Milliseconds left in the idle period.

#### Returns

`number`
