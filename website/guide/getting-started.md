# Getting started

Solidora is a family of small libraries, one per source of non-determinism. Each one wraps a global your code would otherwise reach for directly, such as `Date.now()`, `crypto.randomUUID()` or `Math.random()`, behind a plain object you pass in.

## The idea

Code that calls a global is hard to test. The test has to patch the global, remember to restore it, and hope nothing else ran in between.

Code that receives a provider is easy to test. Production passes the real provider. A test passes a deterministic one that returns exactly what the test needs. Nothing global is patched, and nothing leaks into other tests.

```ts
// Before: reaches for a global
class Coupon {
  isExpired(expiresAt: Temporal.ZonedDateTime) {
    return Date.now() > expiresAt.epochMilliseconds;
  }
}

// After: receives a provider
import type { ITimeProvider } from "@solidora/time";

class Coupon {
  constructor(private readonly time: ITimeProvider<Temporal.ZonedDateTime>) {}

  isExpired(expiresAt: Temporal.ZonedDateTime) {
    return this.time.clock.timestampNow() > expiresAt.epochMilliseconds;
  }
}
```

## Every provider follows the same shape

- **A production entry point** that wraps the real global, for example `createTimeProvider` from `@solidora/time`.
- **A deterministic entry point** for tests and reproducible runs, for example `@solidora/time/deterministic`. You pick a mode (arranged, driven or manual) through a small builder.
- **Narrow interfaces**, so a component can ask only for what it uses.
- **No third-party runtime dependencies**, tree-shakable, ESM and CommonJS.

## Install a provider

::: code-group

```bash [npm]
npm install @solidora/cryptography
npm install @solidora/filesystem
npm install @solidora/identifier
npm install @solidora/logger
npm install @solidora/process
npm install @solidora/random
npm install @solidora/time @solidora/time-adapter-temporal
npm install @solidora/web-page
```

```bash [deno]
deno add jsr:@solidora/cryptography
deno add jsr:@solidora/filesystem
deno add jsr:@solidora/identifier
deno add jsr:@solidora/logger
deno add jsr:@solidora/process
deno add jsr:@solidora/random
deno add jsr:@solidora/time jsr:@solidora/time-adapter-temporal
deno add jsr:@solidora/web-page
```

:::

## A first test

```ts
import type { IRandomNumberGenerator } from "@solidora/random";
import { createRandomProvider } from "@solidora/random/deterministic";

class Dice {
  constructor(private readonly random: IRandomNumberGenerator) {}

  roll() {
    return this.random.generate({ atLeast: 1, atMost: 6, as: "whole" });
  }
}

it("rolls what the test asks for", () => {
  const random = createRandomProvider()
    .asArranged((arrange) => arrange.withFixedGeneratedValue(6))
    .create();
  expect(new Dice(random).roll()).toBe(6);
});
```

## Next steps

Read the page of the provider you need:

- [Cryptography](/typescript/cryptography/)
- [Filesystem](/typescript/filesystem/)
- [Identifier](/typescript/identifier/)
- [Logger](/typescript/logger/)
- [Process](/typescript/process/)
- [Random](/typescript/random/)
- [Time](/typescript/time/)
- [Web page](/typescript/web-page/)
