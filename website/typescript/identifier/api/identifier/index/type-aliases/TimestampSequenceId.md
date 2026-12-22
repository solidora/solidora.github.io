[@solidora/identifier](../../index.md) / [index](../index.md) / TimestampSequenceId

# Type Alias: TimestampSequenceId

> **TimestampSequenceId** = `Branded`\<`"TimestampSequenceId"`\>

A timestamp sequence id: 16-digit milliseconds, `-`, 16-digit counter within that millisecond,
e.g. `0001734815980000-0000000000000000`. Both parts are zero-padded, so string order is
creation order. Unique within one provider only.
