# @solidora/core

Shared building blocks of the solidora providers: declared sequences and their readers, with
the same `whenExhausted` options and error texts in every provider, and the random byte
generator types.

## Interfaces

- [IRandomByteGenerator](interfaces/IRandomByteGenerator.md)
- [ISecureRandomByteGenerator](interfaces/ISecureRandomByteGenerator.md)
- [ISequenceDeclaration](interfaces/ISequenceDeclaration.md)
- [ISequenceOptions](interfaces/ISequenceOptions.md)
- [ISequenceReader](interfaces/ISequenceReader.md)

## Type Aliases

- [SequenceExhaustionBehavior](type-aliases/SequenceExhaustionBehavior.md)

## Functions

- [createSequenceReader](functions/createSequenceReader.md)
- [declareSequence](functions/declareSequence.md)
