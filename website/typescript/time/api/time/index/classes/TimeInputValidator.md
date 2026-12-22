[@solidora/time](../../index.md) / [index](../index.md) / TimeInputValidator

# Class: TimeInputValidator

Validates time and timezone inputs for adapter authors.

## Constructors

### Constructor

> **new TimeInputValidator**(): `TimeInputValidator`

#### Returns

`TimeInputValidator`

## Methods

### assertValid()

> `static` **assertValid**\<`TDate`\>(`time`): asserts time is string \| number \| TDate

Validates `time`.

#### Type Parameters

##### TDate

`TDate`

#### Parameters

##### time

`string` \| `number` \| `TDate`

#### Returns

asserts time is string \| number \| TDate

#### Throws

If `time` is `undefined`, `null`, `NaN`, or blank.

***

### throwInvalidTimeValue()

> `static` **throwInvalidTimeValue**\<`TDate`\>(`time`): `never`

Throws for invalid `time`.

#### Type Parameters

##### TDate

`TDate`

#### Parameters

##### time

`string` \| `number` \| `TDate`

#### Returns

`never`

***

### throwInvalidTimezone()

> `static` **throwInvalidTimezone**(`timezone`): `never`

Throws for invalid `timezone`.

#### Parameters

##### timezone

`string`

#### Returns

`never`
