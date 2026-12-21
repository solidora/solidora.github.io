[@solidora/core](../index.md) / index

# index

Shared building blocks of the solidora providers: declared sequences and their readers, with
the same `whenExhausted` options and error texts in every provider, the random byte generator
types, and the secure random source mark that tells native secure bytes apart from
deterministic ones.

## Interfaces

- [IRandomByteGenerator](interfaces/IRandomByteGenerator.md)
- [ISecureRandomByteGenerator](interfaces/ISecureRandomByteGenerator.md)
- [ISecureRandomSource](interfaces/ISecureRandomSource.md)
- [ISequenceDeclaration](interfaces/ISequenceDeclaration.md)
- [ISequenceOptions](interfaces/ISequenceOptions.md)
- [ISequenceReader](interfaces/ISequenceReader.md)

## Type Aliases

- [SequenceExhaustionBehavior](type-aliases/SequenceExhaustionBehavior.md)

## Functions

- [createSequenceReader](functions/createSequenceReader.md)
- [declareSequence](functions/declareSequence.md)
- [isSecureRandomSource](functions/isSecureRandomSource.md)
