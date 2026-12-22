[@solidora/identifier](../../index.md) / [index](../index.md) / MillisecondOverflowBehavior

# Type Alias: MillisecondOverflowBehavior

> **MillisecondOverflowBehavior** = `"advance"` \| `"throw"`

What `"uuid7"` and `"ulid"` do once one millisecond holds more ids than their random part can
count: `"advance"` moves to the next millisecond (RFC 9562 allows it), `"throw"` throws a
`RangeError`.
