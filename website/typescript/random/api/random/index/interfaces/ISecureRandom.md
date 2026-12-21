[@solidora/random](../../index.md) / [index](../index.md) / ISecureRandom

# Interface: ISecureRandom

Marks a provider, or some of its roles, as fit where randomness must not be guessable (tokens,
identifiers, keys). Only `conformTo("secure")` adds it: a native provider then draws from
`crypto.getRandomValues` only, a deterministic one becomes a test double for that slot. Ask for
`IRandomPicker & ISecureRandom` where a service needs only some roles.

## Extended by

- [`ISecureRandomProvider`](ISecureRandomProvider.md)

## Properties

### \[secureMark\]

> `readonly` **\[secureMark\]**: `true`

Type-only mark: never set at runtime.
