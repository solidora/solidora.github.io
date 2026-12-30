[@solidora/web-page](../../index.md) / [index](../index.md) / InputLimit

# Type Alias: InputLimit\<TType\>

> **InputLimit**\<`TType`\> = `TType` *extends* keyof `ILimits` ? `ILimits`\[`TType`\] : `ILimits`\[keyof `ILimits`\]

The lowest or the highest value of an input: a number, or the text of a date.

## Type Parameters

### TType

`TType` *extends* [`InputType`](InputType.md) = [`InputType`](InputType.md)
