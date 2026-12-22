[@solidora/time-addon-cron](../../index.md) / [index](../index.md) / WithCronApi

# Type Alias: WithCronApi\<TDate, TMonthName, TWeekdayName\>

> **WithCronApi**\<`TDate`, `TMonthName`, `TWeekdayName`\> = `object`

Adds `scheduler.cron` to a composed time provider.

## Type Parameters

### TDate

`TDate`

### TMonthName

`TMonthName` *extends* `string` = [`MonthName`](MonthName.md)

### TWeekdayName

`TWeekdayName` *extends* `string` = [`DayOfWeekName`](DayOfWeekName.md)

## Properties

### scheduler

> **scheduler**: `object`

#### cron

> **cron**: [`ICronApi`](../interfaces/ICronApi.md)\<`TDate`, `TMonthName`, `TWeekdayName`\>

Cron scheduling API using the provider's local timezone.
