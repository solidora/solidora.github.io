[@solidora/time](../../index.md) / [index](../index.md) / IUtcOnlyConverter

# Interface: IUtcOnlyConverter\<TDate\>

A converter exposing UTC conversion only.

## Extended by

- [`IConverter`](IConverter.md)

## Type Parameters

### TDate

`TDate`

## Methods

### convertToUtc()

> **convertToUtc**(`time`): `TDate`

Converts `time` to UTC `TDate`.

#### Parameters

##### time

`string` \| [`EpochMilliseconds`](../type-aliases/EpochMilliseconds.md) \| `TDate`

#### Returns

`TDate`

`time` as UTC.
