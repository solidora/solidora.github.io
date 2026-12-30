[@solidora/web-page](../../index.md) / [deterministic](../index.md) / ManualElement

# Type Alias: ManualElement\<K\>

> **ManualElement**\<`K`\> = `object` & [`IManualElementsGetter`](../interfaces/IManualElementsGetter.md) & [`SelectableElements`](../../index/interfaces/SelectableElements.md)\[`K`\]

An element of a manual page: the same as in production, and what the user does on it.

## Type Parameters

### K

`K` *extends* [`ElementKind`](../../index/type-aliases/ElementKind.md) \| [`TypedInput`](../../index/type-aliases/TypedInput.md) = [`ElementKind`](../../index/type-aliases/ElementKind.md)

## Type Declaration

### user

> `readonly` **user**: [`ElementUser`](ElementUser.md)\<`K`\>

### closest()

> **closest**\<`C`\>(`kind`): `ManualElement`\<`C`\> \| `undefined`

#### Type Parameters

##### C

`C` *extends* keyof [`WebPageElements`](../../index/interfaces/WebPageElements.md)

#### Parameters

##### kind

`C`

#### Returns

`ManualElement`\<`C`\> \| `undefined`

### prepareSwap()

> **prepareSwap**(`prepare`): `Promise`\<[`IPreparedSwap`](../../index/interfaces/IPreparedSwap.md)\<`ManualElement`\<`K`\>\>\>

#### Parameters

##### prepare

(`next`) => `void` \| `Promise`\<`void`\>

#### Returns

`Promise`\<[`IPreparedSwap`](../../index/interfaces/IPreparedSwap.md)\<`ManualElement`\<`K`\>\>\>
