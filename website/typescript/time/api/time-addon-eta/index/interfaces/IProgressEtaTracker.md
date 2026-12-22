[@solidora/time-addon-eta](../../index.md) / [index](../index.md) / IProgressEtaTracker

# Interface: IProgressEtaTracker

Tracks progress toward a known total.

## Extended by

- [`IStagedProgressEtaTracker`](IStagedProgressEtaTracker.md)

## Methods

### abandon()

> **abandon**(): `void`

Abandons tracking.

#### Returns

`void`

***

### done()

> **done**(): `void`

Completes tracking.

#### Returns

`void`

***

### progress()

> **progress**(`chunkSize`): `void`

Reports additional completed work.

#### Parameters

##### chunkSize

`number`

#### Returns

`void`

***

### progressTo()

> **progressTo**(`completed`): `void`

Sets total completed work.

#### Parameters

##### completed

`number`

#### Returns

`void`
