[@solidora/identifier](../../index.md) / [index](../index.md) / IdentifierKinds

# Interface: IdentifierKinds

Each kind of identifier: the id it returns and the options `generate` takes for it.

## Properties

### nanoId

> **nanoId**: `object`

Nano ID: 21 URL-safe characters, 126 random bits, not sortable, reveals nothing. For another
length or alphabet, use `"randomId"`.

#### id

> **id**: [`NanoId`](../type-aliases/NanoId.md)

#### options

> **options**: \[\]

***

### randomId

> **randomId**: `object`

A random string id, 21 URL-safe characters by default.

#### id

> **id**: [`RandomId`](../type-aliases/RandomId.md)

#### options

> **options**: \[`options?`: [`IRandomIdOptions`](IRandomIdOptions.md)\]

***

### timestampSequenceId

> **timestampSequenceId**: `object`

Milliseconds and a counter: sortable, readable, unique within one provider only.

#### id

> **id**: [`TimestampSequenceId`](../type-aliases/TimestampSequenceId.md)

#### options

> **options**: \[\]

***

### ulid

> **ulid**: `object`

ULID: milliseconds and 80 random bits in 26 characters, sortable.

#### id

> **id**: [`Ulid`](../type-aliases/Ulid.md)

#### options

> **options**: \[\]

***

### uuid4

> **uuid4**: `object`

UUID version 4: 122 random bits, not sortable, reveals nothing.

#### id

> **id**: [`Uuid`](../type-aliases/Uuid.md)

#### options

> **options**: \[\]

***

### uuid7

> **uuid7**: `object`

UUID version 7: Unix milliseconds and random bits, sortable. Reveals its creation time.

#### id

> **id**: [`Uuid`](../type-aliases/Uuid.md)

#### options

> **options**: \[\]
