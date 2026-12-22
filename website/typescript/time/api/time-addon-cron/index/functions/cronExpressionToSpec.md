[@solidora/time-addon-cron](../../index.md) / [index](../index.md) / cronExpressionToSpec

# Function: cronExpressionToSpec()

> **cronExpressionToSpec**\<`TDate`, `TMonthName`, `TWeekdayName`\>(`expression`, `calendarScheme`): [`ICronSpec`](../interfaces/ICronSpec.md)\<`TMonthName`, `TWeekdayName`\>

Converts a cron expression to its [ICronSpec](../interfaces/ICronSpec.md) equivalent.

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

[`ICronSpec`](../interfaces/ICronSpec.md)\<`TMonthName`, `TWeekdayName`\>
