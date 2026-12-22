[@solidora/time-addon-cron](../../index.md) / [index](../index.md) / parseCronSpec

# Function: parseCronSpec()

> **parseCronSpec**\<`TDate`, `TMonthName`, `TWeekdayName`\>(`spec`, `calendarScheme`): [`ParsedCronExpression`](../interfaces/ParsedCronExpression.md)

Parses a JSON cron spec; ranges and names come from `calendarScheme`.

## Type Parameters

### TDate

`TDate`

### TMonthName

`TMonthName` *extends* `string`

### TWeekdayName

`TWeekdayName` *extends* `string`

## Parameters

### spec

[`ICronSpec`](../interfaces/ICronSpec.md)\<`NoInferName`\<`TMonthName`\>, `NoInferName`\<`TWeekdayName`\>\>

### calendarScheme

`ICalendarScheme`\<`TDate`, `TMonthName`, `TWeekdayName`\>

## Returns

[`ParsedCronExpression`](../interfaces/ParsedCronExpression.md)

## Throws

If a field is malformed or out of range.
