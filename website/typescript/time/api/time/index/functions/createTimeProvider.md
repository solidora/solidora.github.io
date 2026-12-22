[@solidora/time](../../index.md) / [index](../index.md) / createTimeProvider

# Function: createTimeProvider()

## Call Signature

> **createTimeProvider**\<`TDate`\>(`adapter`): [`IUtcOnlyTimeProviderBuilder`](../interfaces/IUtcOnlyTimeProviderBuilder.md)\<`TDate`\>

Starts building a system time provider on `adapter`.

### Type Parameters

#### TDate

`TDate`

### Parameters

#### adapter

[`IUtcOnlyAdapter`](../interfaces/IUtcOnlyAdapter.md)\<`TDate`\>

The adapter.

### Returns

[`IUtcOnlyTimeProviderBuilder`](../interfaces/IUtcOnlyTimeProviderBuilder.md)\<`TDate`\>

The builder.

### Example

```ts
const timeProvider = createTimeProvider(adapter).asNative().create();
```

## Call Signature

> **createTimeProvider**\<`TDate`\>(`adapter`): [`ITimeProviderBuilder`](../interfaces/ITimeProviderBuilder.md)\<`TDate`\>

Starts building a system time provider on `adapter`.

### Type Parameters

#### TDate

`TDate`

### Parameters

#### adapter

[`IAdapter`](../interfaces/IAdapter.md)\<`TDate`\>

The adapter.

### Returns

[`ITimeProviderBuilder`](../interfaces/ITimeProviderBuilder.md)\<`TDate`\>

The builder.
