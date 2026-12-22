[@solidora/time-addon-eta](../../index.md) / [index](../index.md) / IProgressEtaTrackBuilder

# Interface: IProgressEtaTrackBuilder

Configures known-total progress tracking.

## Methods

### start()

> **start**(`notify`): [`IProgressEtaTracker`](IProgressEtaTracker.md)

Starts tracking until `done()` or `abandon()`.

#### Parameters

##### notify

(`snapshot`) => `void`

#### Returns

[`IProgressEtaTracker`](IProgressEtaTracker.md)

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
