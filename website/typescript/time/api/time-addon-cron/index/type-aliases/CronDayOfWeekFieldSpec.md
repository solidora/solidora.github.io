[@solidora/time-addon-cron](../../index.md) / [index](../index.md) / CronDayOfWeekFieldSpec

# Type Alias: CronDayOfWeekFieldSpec\<TWeekdayName\>

> **CronDayOfWeekFieldSpec**\<`TWeekdayName`\> = `"*"` \| `number` \| [`NumericString`](NumericString.md) \| `TWeekdayName` \| [`CronDayOfWeekRangeSpec`](../interfaces/CronDayOfWeekRangeSpec.md)\<`TWeekdayName`\> \| (`number` \| [`NumericString`](NumericString.md) \| `TWeekdayName` \| [`CronDayOfWeekRangeSpec`](../interfaces/CronDayOfWeekRangeSpec.md)\<`TWeekdayName`\>)[]

Weekday cron field value.

## Type Parameters

### TWeekdayName

`TWeekdayName` *extends* `string` = [`DayOfWeekName`](DayOfWeekName.md)
