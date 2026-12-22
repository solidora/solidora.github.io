[@solidora/time](../../index.md) / [index](../index.md) / CalendarSchemeFieldsHelper

# Class: CalendarSchemeFieldsHelper

Calendar-agnostic operations on calendar fields.

## Constructors

### Constructor

> **new CalendarSchemeFieldsHelper**(): `CalendarSchemeFieldsHelper`

#### Returns

`CalendarSchemeFieldsHelper`

## Methods

### equals()

> `static` **equals**(`a`, `b`): `boolean`

Whether `a` and `b` denote the same wall-clock instant.

#### Parameters

##### a

[`ComposableCalendarSchemeFields`](../type-aliases/ComposableCalendarSchemeFields.md)

##### b

[`ComposableCalendarSchemeFields`](../type-aliases/ComposableCalendarSchemeFields.md)

#### Returns

`boolean`

***

### toComposable()

> `static` **toComposable**(`fields`): [`ComposableCalendarSchemeFields`](../type-aliases/ComposableCalendarSchemeFields.md)

Drops the derived `weekday`.

#### Parameters

##### fields

[`CalendarSchemeFields`](../interfaces/CalendarSchemeFields.md)

#### Returns

[`ComposableCalendarSchemeFields`](../type-aliases/ComposableCalendarSchemeFields.md)
