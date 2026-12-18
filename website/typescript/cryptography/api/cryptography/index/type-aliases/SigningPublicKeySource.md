[@solidora/cryptography](../../index.md) / [index](../index.md) / SigningPublicKeySource

# Type Alias: SigningPublicKeySource

> **SigningPublicKeySource** = \{ `data`: `Uint8Array`; `format`: `"raw"` \| `"spki"`; \} \| \{ `data`: [`IJsonWebKey`](../interfaces/IJsonWebKey.md); `format`: `"jwk"`; \}

Where an imported signing public key comes from.
