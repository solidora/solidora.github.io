# Getting started

Solidora is a family of small libraries, one per source of non-determinism. Each one wraps a global your code would otherwise reach for directly, such as `Date.now()`, `setTimeout` or `Math.random()`, behind a plain object you pass in.

## The idea

Code that calls a global is hard to test. The test has to patch the global, remember to restore it, and hope nothing else ran in between.

Code that receives a provider is easy to test. Production passes the real provider. A test passes a deterministic one that returns exactly what the test needs. Nothing global is patched, and nothing leaks into other tests.

```ts
// Before: reaches for a global
class Coupon {
  isExpired(expiresAt: Date) {
    return Date.now() > expiresAt.getTime();
  }
}

// After: receives a provider
class Coupon {
  constructor(private readonly time: ITimeProvider<Date>) {}

  isExpired(expiresAt: Date) {
    return this.time.clock.timestampNow() > expiresAt.getTime();
  }
}
```

## Every provider follows the same shape

- **A production entry point** that wraps the real global, for example `createTimeProvider` from `@solidora/time`.
- **A deterministic entry point** for tests and reproducible runs, for example `@solidora/time/deterministic`. You pick a strategy (fixed, manual, sequential, seeded and so on) through a small builder.
- **Narrow interfaces**, so a component can ask only for what it uses.
- **Zero runtime dependencies**, tree-shakable, ESM and CommonJS.

## Install a provider

::: code-group

```bash [npm]
npm install @solidora/time @solidora/time-adapter-native
npm install @solidora/random
```

```bash [deno]
deno add jsr:@solidora/time jsr:@solidora/time-adapter-native
deno add jsr:@solidora/random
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
  const dice = new Dice(createRandomProvider().asFixed().withGeneratedValue(6).create());
  expect(dice.roll()).toBe(6);
});
```

## Next steps

- Read the [time provider](/typescript/time/) page.
- Read the [random provider](/typescript/random/) page.
