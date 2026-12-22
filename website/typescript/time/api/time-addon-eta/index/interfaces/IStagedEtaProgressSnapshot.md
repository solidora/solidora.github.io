[@solidora/time-addon-eta](../../index.md) / [index](../index.md) / IStagedEtaProgressSnapshot

# Interface: IStagedEtaProgressSnapshot

Snapshot of multi-stage progress.

## Extends

- `IEtaEstimate`

## Properties

### currentStageIndex

> `readonly` **currentStageIndex**: `number`

Current stage index.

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

### rate?

> `readonly` `optional` **rate?**: `number`

Overall completion rate per millisecond.

#### Inherited from

`IEtaEstimate.rate`

***

### remainingMilliseconds?

> `readonly` `optional` **remainingMilliseconds?**: `number`

Estimated time remaining.

#### Inherited from

`IEtaEstimate.remainingMilliseconds`

***

### stageCompleted

> `readonly` **stageCompleted**: `number`

Completed work in the current stage.

***

### stageCount

> `readonly` **stageCount**: `number`

Total stage count.

***

### stagePercentage

> `readonly` **stagePercentage**: `number`

Current-stage completion percentage.

***

### stageRemaining

> `readonly` **stageRemaining**: `number`

Remaining work in the current stage.

***

### stageTotal

> `readonly` **stageTotal**: `number`

Current stage total.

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
