[@solidora/time-addon-eta](../../index.md) / [index](../index.md) / IStagedProgressEtaTrackBuilder

# Interface: IStagedProgressEtaTrackBuilder

Configures multi-stage progress tracking.

## Methods

### start()

> **start**(`notify`): [`IStagedProgressEtaTracker`](IStagedProgressEtaTracker.md)

Starts tracking until `done()` or `abandon()`.

#### Parameters

##### notify

(`snapshot`) => `void`

#### Returns

[`IStagedProgressEtaTracker`](IStagedProgressEtaTracker.md)

***

### withAlgorithm()

> **withAlgorithm**(`algorithm`): `this`

Sets the rate algorithm; defaults to `"windowed"`.

#### Parameters

##### algorithm

[`EtaRateAlgorithm`](../type-aliases/EtaRateAlgorithm.md)

#### Returns

`this`

***

### withNotificationInterval()

> **withNotificationInterval**(`milliseconds`): `this`

Sets notification interval; defaults to `1000`, clamped to `0`.

#### Parameters

##### milliseconds

`number`

#### Returns

`this`
