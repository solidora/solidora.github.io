[@solidora/identifier](../index.md) / index

# index

Native identifier providers: UUID v7 and v4, ULID, Nano ID, random string ids and timestamp sequence
ids, from `crypto.getRandomValues` and the clock you inject, through
`createIdentifierProvider().asNative(...)`.

## Interfaces

- [IClockedNativeIdentifierOptions](interfaces/IClockedNativeIdentifierOptions.md)
- [IdentifierKinds](interfaces/IdentifierKinds.md)
- [IIdentifierGenerator](interfaces/IIdentifierGenerator.md)
- [IIdentifierProvider](interfaces/IIdentifierProvider.md)
- [IIdentifierProviderBuilder](interfaces/IIdentifierProviderBuilder.md)
- [INativeIdentifierOptions](interfaces/INativeIdentifierOptions.md)
- [INativeIdentifierProviderBuilder](interfaces/INativeIdentifierProviderBuilder.md)
- [IRandomIdOptions](interfaces/IRandomIdOptions.md)
- [ITimestampClock](interfaces/ITimestampClock.md)

## Type Aliases

- [ClockedIdentifierKind](type-aliases/ClockedIdentifierKind.md)
- [IdentifierKind](type-aliases/IdentifierKind.md)
- [MillisecondOverflowBehavior](type-aliases/MillisecondOverflowBehavior.md)
- [NanoId](type-aliases/NanoId.md)
- [RandomId](type-aliases/RandomId.md)
- [RandomizedIdentifierKind](type-aliases/RandomizedIdentifierKind.md)
- [TimestampSequenceId](type-aliases/TimestampSequenceId.md)
- [Ulid](type-aliases/Ulid.md)
- [Uuid](type-aliases/Uuid.md)

## Functions

- [createIdentifierProvider](functions/createIdentifierProvider.md)
