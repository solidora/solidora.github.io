[@solidora/time](../../index.md) / [deterministic](../index.md) / createTimeProvider

# Function: createTimeProvider()

## Call Signature

> **createTimeProvider**\<`TDate`\>(`adapter`): [`IUtcOnlyDeterministicTimeProviderBuilder`](../interfaces/IUtcOnlyDeterministicTimeProviderBuilder.md)\<`TDate`\>

Starts building a deterministic time provider on `adapter`.

### Type Parameters

#### TDate

`TDate`

### Parameters

#### adapter

[`IUtcOnlyAdapter`](../../index/interfaces/IUtcOnlyAdapter.md)\<`TDate`\>

The adapter.

### Returns

[`IUtcOnlyDeterministicTimeProviderBuilder`](../interfaces/IUtcOnlyDeterministicTimeProviderBuilder.md)\<`TDate`\>

The builder.

### Example

```ts
const timeProvider = createTimeProvider(adapter)
  .asArranged((arrange) => arrange.withFixedTime("2024-01-01"))
  .create();
```

## Call Signature

> **createTimeProvider**\<`TDate`\>(`adapter`): [`IDeterministicTimeProviderBuilder`](../interfaces/IDeterministicTimeProviderBuilder.md)\<`TDate`\>

Starts building a deterministic time provider on `adapter`.

### Type Parameters

#### TDate

`TDate`

### Parameters

#### adapter

[`IAdapter`](../../index/interfaces/IAdapter.md)\<`TDate`\>

The adapter.

### Returns

[`IDeterministicTimeProviderBuilder`](../interfaces/IDeterministicTimeProviderBuilder.md)\<`TDate`\>

The builder.
