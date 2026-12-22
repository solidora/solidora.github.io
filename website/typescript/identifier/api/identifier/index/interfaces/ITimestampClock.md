[@solidora/identifier](../../index.md) / [index](../index.md) / ITimestampClock

# Interface: ITimestampClock

The clock identifiers read: milliseconds since the Unix epoch, as a whole number. A
`@solidora/time` provider's `clock` fits, so does `{ timestampNow: () => Date.now() }`.

## Methods

### timestampNow()

> **timestampNow**(): `number`

Milliseconds since the Unix epoch.

#### Returns

`number`
