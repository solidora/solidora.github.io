[@solidora/time-addon-cron](../../index.md) / [index](../index.md) / computeNextOccurrence

# Function: computeNextOccurrence()

> **computeNextOccurrence**\<`TDate`\>(`parsed`, `from`, `timezone`, `calendarScheme`): `TDate`

Computes the next matching `TDate` strictly after `from`.

## Type Parameters

### TDate

`TDate`

## Parameters

### parsed

[`ParsedCronExpression`](../interfaces/ParsedCronExpression.md)

### from

`TDate`

### timezone

`string`

### calendarScheme

`ICalendarScheme`\<`TDate`, `string`, `string`\>

## Returns

`TDate`

## Throws

If no match is found within the search bound.
