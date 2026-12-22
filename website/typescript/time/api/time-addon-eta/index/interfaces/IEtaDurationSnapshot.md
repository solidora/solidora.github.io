[@solidora/time-addon-eta](../../index.md) / [index](../index.md) / IEtaDurationSnapshot

# Interface: IEtaDurationSnapshot

Snapshot of an estimated-duration schedule.

## Properties

### elapsedMilliseconds

> `readonly` **elapsedMilliseconds**: `DurationMilliseconds`

***

### eta?

> `readonly` `optional` **eta?**: `EpochMilliseconds`

`undefined` only when abandoned.

***

### remainingMilliseconds?

> `readonly` `optional` **remainingMilliseconds?**: `DurationMilliseconds`

`undefined` only when abandoned.

***

### startTime

> `readonly` **startTime**: `EpochMilliseconds`

***

### status

> `readonly` **status**: [`EtaStatus`](../type-aliases/EtaStatus.md)
