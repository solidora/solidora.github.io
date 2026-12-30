[@solidora/web-page](../../index.md) / [deterministic](../index.md) / IDeterministicWebPageProviderBuilder

# Interface: IDeterministicWebPageProviderBuilder

Starts building a deterministic provider: pick the mode first.

## Methods

### asManual()

> **asManual**(`configure?`): [`IManualWebPageProviderBuilder`](IManualWebPageProviderBuilder.md)

A page in memory, whose user is the test: `page.user` and the `user` of each element.
`configure` declares what it is at first, and it is empty otherwise.

#### Parameters

##### configure?

(`manual`) => [`IManualWebPageOptions`](IManualWebPageOptions.md)

#### Returns

[`IManualWebPageProviderBuilder`](IManualWebPageProviderBuilder.md)

#### Throws

If `configure` is not a function returning the options it was given.
