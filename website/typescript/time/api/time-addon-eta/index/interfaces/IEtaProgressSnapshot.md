[@solidora/time-addon-eta](../../index.md) / [index](../index.md) / IEtaProgressSnapshot

# Interface: IEtaProgressSnapshot

Snapshot of known-total progress.

## Extends

- `IEtaEstimate`

## Properties

### completed

> `readonly` **completed**: `number`

Completed work.

***

### elapsedMilliseconds

> `readonly` **elapsedMilliseconds**: `number`

Elapsed milliseconds since `startTime`.

#### Inherited from

`IEtaEstimate.elapsedMilliseconds`

***

### eta?

> `readonly` `optional` **eta?**: `number`

Estimated completion timestamp.

#### Inherited from

`IEtaEstimate.eta`

***

### percentage

> `readonly` **percentage**: `number`

Completion percentage.

***

### rate?

> `readonly` `optional` **rate?**: `number`

Overall completion rate per millisecond.

#### Inherited from

`IEtaEstimate.rate`

***

### remaining

> `readonly` **remaining**: `number`

Remaining work.

***

### remainingMilliseconds?

> `readonly` `optional` **remainingMilliseconds?**: `number`

Estimated time remaining.

#### Inherited from

`IEtaEstimate.remainingMilliseconds`

***

### startTime

> `readonly` **startTime**: `number`

Epoch timestamp when tracking started.

#### Inherited from

`IEtaEstimate.startTime`

***

### status

> `readonly` **status**: [`EtaStatus`](../type-aliases/EtaStatus.md)

#### Inherited from

`IEtaEstimate.status`

***

### total

> `readonly` **total**: `number`

Total work.
