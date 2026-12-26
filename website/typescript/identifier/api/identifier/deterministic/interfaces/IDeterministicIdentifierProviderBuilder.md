[@solidora/identifier](../../index.md) / [deterministic](../index.md) / IDeterministicIdentifierProviderBuilder

# Interface: IDeterministicIdentifierProviderBuilder

Starts building a deterministic identifier provider: pick the mode first.

## Methods

### asArranged()

> **asArranged**\<`TDeclared`\>(`arrange`): \[`TDeclared`\] *extends* \[`never`\] ? `never` : [`IArrangedIdentifierProviderBuilder`](IArrangedIdentifierProviderBuilder.md)\<`TDeclared`\>

Returns the ids `arrange` declares, per kind, e.g.
`(arrange) => arrange.withFixed("uuid7", "0190a6e2-8c3b-7a51-9f2e-3c4d5e6f7a80")`. Only the
declared kinds are offered, and at least one must be.

#### Type Parameters

##### TDeclared

`TDeclared` *extends* keyof [`IdentifierKinds`](../../index/interfaces/IdentifierKinds.md)

#### Parameters

##### arrange

(`arrange`) => [`IArrangedIdentifierOptions`](IArrangedIdentifierOptions.md)\<`TDeclared`\>

#### Returns

\[`TDeclared`\] *extends* \[`never`\] ? `never` : [`IArrangedIdentifierProviderBuilder`](IArrangedIdentifierProviderBuilder.md)\<`TDeclared`\>

#### Throws

If `arrange` is not a function, returns something other than the options
it was given, or declares nothing.

***

### asDrivenBy()

#### Call Signature

> **asDrivenBy**(`drive`): [`IDrivenIdentifierProviderBuilder`](IDrivenIdentifierProviderBuilder.md)\<keyof [`IdentifierKinds`](../../index/interfaces/IdentifierKinds.md)\>

Runs the native algorithms on the clock and random source `drive` sets, so the same clock
and bytes give the same ids every run, e.g.
`(drive) => drive.withClock(clock).withRandomSource(bytes)`: every kind.

##### Parameters

###### drive

(`drive`) => [`IClockedRandomizedDrivenIdentifierOptions`](IClockedRandomizedDrivenIdentifierOptions.md)

##### Returns

[`IDrivenIdentifierProviderBuilder`](IDrivenIdentifierProviderBuilder.md)\<keyof [`IdentifierKinds`](../../index/interfaces/IdentifierKinds.md)\>

##### Throws

If `drive` is not a function, returns something other than the options
it was given, sets no source, or sets an overflow behavior but no clock.

#### Call Signature

> **asDrivenBy**(`drive`): [`IDrivenIdentifierProviderBuilder`](IDrivenIdentifierProviderBuilder.md)\<`"timestampSequenceId"`\>

Runs on the clock `drive` sets alone: `"timestampSequenceId"`.

##### Parameters

###### drive

(`drive`) => [`IClockedDrivenIdentifierOptions`](IClockedDrivenIdentifierOptions.md)

##### Returns

[`IDrivenIdentifierProviderBuilder`](IDrivenIdentifierProviderBuilder.md)\<`"timestampSequenceId"`\>

##### Throws

If `drive` is not a function, or returns something other than the
options it was given.

#### Call Signature

> **asDrivenBy**(`drive`): [`IDrivenIdentifierProviderBuilder`](IDrivenIdentifierProviderBuilder.md)\<[`RandomizedIdentifierKind`](../../index/type-aliases/RandomizedIdentifierKind.md)\>

Runs on the random source `drive` sets alone: `"uuid4"`, `"nanoId"` and `"randomId"`.

##### Parameters

###### drive

(`drive`) => [`IRandomizedDrivenIdentifierOptions`](IRandomizedDrivenIdentifierOptions.md)

##### Returns

[`IDrivenIdentifierProviderBuilder`](IDrivenIdentifierProviderBuilder.md)\<[`RandomizedIdentifierKind`](../../index/type-aliases/RandomizedIdentifierKind.md)\>

##### Throws

If `drive` is not a function, or returns something other than the
options it was given.
