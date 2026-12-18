[@solidora/cryptography](../../index.md) / [index](../index.md) / Exportable

# Type Alias: Exportable\<TKey\>

> **Exportable**\<`TKey`\> = `TKey` & `object`

A key whose material can be read back with `export…`. Keys are not exportable unless asked
for with `{ exportable: true }` when generated or imported, and exporting any other key is a
compile error. WebCrypto calls this flag "extractable".

## Type Parameters

### TKey

`TKey` *extends* [`ICryptoKey`](../interfaces/ICryptoKey.md)

## Type Declaration

### \[exportableMark\]

> `readonly` **\[exportableMark\]**: `true`
