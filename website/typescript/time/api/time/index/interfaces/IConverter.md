[@solidora/time](../../index.md) / [index](../index.md) / IConverter

# Interface: IConverter\<TDate\>

Converts raw input to UTC or local `TDate`.

## Extends

- [`IUtcOnlyConverter`](IUtcOnlyConverter.md)\<`TDate`\>
- `ILocalOnlyConverter`\<`TDate`\>

## Type Parameters

### TDate

`TDate`

## Methods

### convertToLocal()

> **convertToLocal**(`time`): `TDate`

Converts `time` to local `TDate`.

#### Parameters

##### time

`string` \| [`EpochMilliseconds`](../type-aliases/EpochMilliseconds.md) \| `TDate`

#### Returns

`TDate`

`time` as local time.

#### Inherited from

`ILocalOnlyConverter.convertToLocal`

***

### convertToUtc()

> **convertToUtc**(`time`): `TDate`

Converts `time` to UTC `TDate`.

#### Parameters

##### time

`string` \| [`EpochMilliseconds`](../type-aliases/EpochMilliseconds.md) \| `TDate`

#### Returns

`TDate`

`time` as UTC.

#### Inherited from

[`IUtcOnlyConverter`](IUtcOnlyConverter.md).[`convertToUtc`](IUtcOnlyConverter.md#converttoutc)
