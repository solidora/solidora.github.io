[@solidora/time-addon-eta](../../index.md) / [index](../index.md) / IEtaTrackBuilder

# Interface: IEtaTrackBuilder

Configures an ETA schedule.

## Methods

### withEstimatedDuration()

> **withEstimatedDuration**(`expectedDurationMilliseconds`): [`IDurationEtaTrackBuilder`](IDurationEtaTrackBuilder.md)

Tracks an estimated duration.

#### Parameters

##### expectedDurationMilliseconds

`number`

#### Returns

[`IDurationEtaTrackBuilder`](IDurationEtaTrackBuilder.md)

#### Throws

If `expectedDurationMilliseconds` is negative.

***

### withKnownTotal()

> **withKnownTotal**(`total`): [`IProgressEtaTrackBuilder`](IProgressEtaTrackBuilder.md)

Tracks progress toward a known total.

#### Parameters

##### total

`number`

#### Returns

[`IProgressEtaTrackBuilder`](IProgressEtaTrackBuilder.md)

#### Throws

If `total` is negative.

***

### withStages()

> **withStages**(`stages`): [`IStagedProgressEtaTrackBuilder`](IStagedProgressEtaTrackBuilder.md)

Tracks weighted stages.

#### Parameters

##### stages

readonly [`IEtaStage`](IEtaStage.md)[]

#### Returns

[`IStagedProgressEtaTrackBuilder`](IStagedProgressEtaTrackBuilder.md)

#### Throws

If `stages` is empty, any weight is negative, or all weights are `0`.
