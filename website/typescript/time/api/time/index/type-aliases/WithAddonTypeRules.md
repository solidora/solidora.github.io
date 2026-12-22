[@solidora/time](../../index.md) / [index](../index.md) / WithAddonTypeRules

# Type Alias: WithAddonTypeRules\<TProvider, TRules\>

> **WithAddonTypeRules**\<`TProvider`, `TRules`\> = `TProvider` & (`RuleResultParameters`\<`TRules`, `TProvider`\> *extends* (`result`) => `void` ? `TResults` : `never`)

`TProvider` plus what each rule of the `TRules` union adds to it.

## Type Parameters

### TProvider

`TProvider`

### TRules

`TRules` *extends* [`IAddonTypeRule`](../interfaces/IAddonTypeRule.md)
