[@solidora/time-addon-cron](../../index.md) / [index](../index.md) / ICronApi

# Interface: ICronApi\<TDate, TMonthName, TWeekdayName\>

Cron scheduling API exposed by the addon.

## Type Parameters

### TDate

`TDate`

### TMonthName

`TMonthName` *extends* `string` = [`MonthName`](../type-aliases/MonthName.md)

### TWeekdayName

`TWeekdayName` *extends* `string` = [`DayOfWeekName`](../type-aliases/DayOfWeekName.md)

## Methods

### schedule()

#### Call Signature

> **schedule**(`expression`, `callback`): `IScheduledHandle`

Schedules `callback` from a cron expression.

##### Parameters

###### expression

`string`

A 5-field cron expression.

###### callback

() => `void`

##### Returns

`IScheduledHandle`

##### Throws

If `expression` is malformed.

#### Call Signature

> **schedule**(`spec`, `callback`): `IScheduledHandle`

Schedules `callback` from a JSON cron spec.

##### Parameters

###### spec

[`ICronSpec`](ICronSpec.md)\<`TMonthName`, `TWeekdayName`\>

The cron spec.

###### callback

() => `void`

##### Returns

`IScheduledHandle`

##### Throws

If `spec` is malformed.
