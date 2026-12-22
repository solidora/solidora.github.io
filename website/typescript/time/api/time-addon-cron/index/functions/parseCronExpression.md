[@solidora/time-addon-cron](../../index.md) / [index](../index.md) / parseCronExpression

# Function: parseCronExpression()

> **parseCronExpression**\<`TDate`, `TMonthName`, `TWeekdayName`\>(`expression`, `calendarScheme`): [`ParsedCronExpression`](../interfaces/ParsedCronExpression.md)

Parses a standard 5-field cron expression.

## Type Parameters

### TDate

`TDate`

### TMonthName

`TMonthName` *extends* `string`

### TWeekdayName

`TWeekdayName` *extends* `string`

## Parameters

### expression

`string`

### calendarScheme

`ICalendarScheme`\<`TDate`, `TMonthName`, `TWeekdayName`\>

## Returns

[`ParsedCronExpression`](../interfaces/ParsedCronExpression.md)

## Throws

If `expression` is malformed or out of range.
