[@solidora/time-addon-eta](../../index.md) / [index](../index.md) / IStagedProgressEtaTracker

# Interface: IStagedProgressEtaTracker

Tracks progress across multiple stages.

## Extends

- [`IProgressEtaTracker`](IProgressEtaTracker.md)

## Methods

### abandon()

> **abandon**(): `void`

Abandons tracking.

#### Returns

`void`

#### Inherited from

[`IProgressEtaTracker`](IProgressEtaTracker.md).[`abandon`](IProgressEtaTracker.md#abandon)

***

### done()

> **done**(): `void`

Completes tracking.

#### Returns

`void`

#### Inherited from

[`IProgressEtaTracker`](IProgressEtaTracker.md).[`done`](IProgressEtaTracker.md#done)

***

### nextStage()

> **nextStage**(): `void`

Completes the current stage and moves to the next.

#### Returns

`void`

#### Throws

If called on the last stage.

***

### progress()

> **progress**(`chunkSize`): `void`

Reports additional completed work.

#### Parameters

##### chunkSize

`number`

#### Returns

`void`

#### Inherited from

[`IProgressEtaTracker`](IProgressEtaTracker.md).[`progress`](IProgressEtaTracker.md#progress)

***

### progressTo()

> **progressTo**(`completed`): `void`

Sets total completed work.

#### Parameters

##### completed

`number`

#### Returns

`void`

#### Inherited from

[`IProgressEtaTracker`](IProgressEtaTracker.md).[`progressTo`](IProgressEtaTracker.md#progressto)
