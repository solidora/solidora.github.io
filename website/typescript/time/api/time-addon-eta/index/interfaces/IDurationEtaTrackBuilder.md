[@solidora/time-addon-eta](../../index.md) / [index](../index.md) / IDurationEtaTrackBuilder

# Interface: IDurationEtaTrackBuilder

Configures estimated-duration tracking.

## Methods

### start()

> **start**(`notify`): [`IDurationEtaTracker`](IDurationEtaTracker.md)

Starts tracking until `done()` or `abandon()`.

#### Parameters

##### notify

(`snapshot`) => `void`

#### Returns

[`IDurationEtaTracker`](IDurationEtaTracker.md)

***

### withNotificationInterval()

> **withNotificationInterval**(`milliseconds`): `this`

Sets notification interval; defaults to `1000`, clamped to `0`.

#### Parameters

##### milliseconds

`number`

#### Returns

`this`
