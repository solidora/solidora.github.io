[@solidora/time-addon-cron](../../index.md) / [index](../index.md) / ICronSpec

# Interface: ICronSpec\<TMonthName, TWeekdayName\>

JSON-friendly 5-field cron specification.

## Type Parameters

### TMonthName

`TMonthName` *extends* `string` = [`MonthName`](../type-aliases/MonthName.md)

### TWeekdayName

`TWeekdayName` *extends* `string` = [`DayOfWeekName`](../type-aliases/DayOfWeekName.md)

## Properties

### dayOfMonth?

> `readonly` `optional` **dayOfMonth?**: [`CronNumericFieldSpec`](../type-aliases/CronNumericFieldSpec.md)

***

### dayOfWeek?

> `readonly` `optional` **dayOfWeek?**: [`CronDayOfWeekFieldSpec`](../type-aliases/CronDayOfWeekFieldSpec.md)\<`TWeekdayName`\>

***

### hour?

> `readonly` `optional` **hour?**: [`CronNumericFieldSpec`](../type-aliases/CronNumericFieldSpec.md)

***

### minute?

> `readonly` `optional` **minute?**: [`CronNumericFieldSpec`](../type-aliases/CronNumericFieldSpec.md)

***

### month?

> `readonly` `optional` **month?**: [`CronMonthFieldSpec`](../type-aliases/CronMonthFieldSpec.md)\<`TMonthName`\>
