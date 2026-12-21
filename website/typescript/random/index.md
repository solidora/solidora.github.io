---
order: 2
replaces: "`Math.random()`"
---

# Random

[`@solidora/random`](https://www.npmjs.com/package/@solidora/random) makes randomness an injectable dependency. Code that draws a number, picks an item, shuffles a list or rolls for an event receives a provider instead of calling `Math.random()`. Random or pseudo-random in production, deterministic in tests.

ESM and CommonJS, tree-shakable, for Node, browsers, Deno and Bun.

::: warning Pre-1.0
`@solidora/random` is still before its first major version and may get breaking changes.
:::

## Install

::: code-group

```bash [npm]
npm install @solidora/random
```

```bash [deno]
deno add jsr:@solidora/random
```

:::

## Quick start

```ts
import { createRandomProvider, type IRandomPicker } from "@solidora/random";

class LootTable {
  constructor(private readonly random: IRandomPicker) {}

  drop(): string {
    return this.random.pick({
      from: [
        { value: "common", chances: 70 },
        { value: "rare", chances: 25 },
        { value: "epic", chances: 5 },
      ],
    });
  }
}

const loot = new LootTable(createRandomProvider().asNative().create());
```

```ts
import { createRandomProvider } from "@solidora/random/deterministic";

const loot = new LootTable(
  createRandomProvider()
    .asArranged((arrange) => arrange.withFixedPickedIndex(2))
    .create(),
);
expect(loot.drop()).toBe("epic");
```

## API

Every method takes one options object. Each method also has its own interface, so code can ask for only what it uses: `IRandomNumberGenerator` (`generate`), `IRandomManyNumberGenerator` (`generateMany`), `IRandomPicker` (`pick`), `IRandomManyPicker` (`pickMany`), `IRandomShuffler` (`shuffle`, `toShuffled`) and `IRandomEventDecider` (`happens`). `IRandomProvider` extends all six.

### `generate({ lower, upper, as })`

Draws a number uniformly from a range, with exactly one lower bound, one upper bound and `as`.

| bound | included | excluded |
| --- | --- | --- |
| lower | `atLeast` | `above` |
| upper | `atMost` | `below` |

```ts
random.generate({ atLeast: 1, atMost: 6, as: "whole" }); // 1 ≤ x ≤ 6, an integer
random.generate({ atLeast: 0, below: 1, as: "fractional" }); // 0 ≤ x < 1
random.generate({ above: 0, below: 1, as: "fractional" }); // 0 < x < 1
```

Whole draws use rejection sampling, with no modulo bias. An empty or invalid range throws a `RangeError`.

### `pick({ from })`

Picks one item, with equal chances or with relative `chances`:

```ts
random.pick({ from: ["red", "green", "blue"] });
random.pick({
  from: [
    { value: "heads", chances: 3 },
    { value: "tails", chances: 1 },
  ],
});
```

### `shuffle({ from })` and `toShuffled({ from })`

`shuffle` reorders `from` in place. `toShuffled` returns a shuffled copy. Every order is equally likely (Fisher-Yates).

```ts
random.shuffle({ from: cards });
const deck = random.toShuffled({ from: cards });
```

### `happens({ chances, outOf })` or `happens({ probability })`

Tells whether an event happens this time.

```ts
if (random.happens({ chances: 1, outOf: 20 })) criticalHit(); // exact, no floating point
if (random.happens({ probability: errorRate })) simulateFailure(); // a value from 0 to 1
```

## Native sources

`createRandomProvider().asNative()` draws from one source, and only that one:

| Builder | Draws from | Builds |
| --- | --- | --- |
| `asNative()` | `crypto.getRandomValues` when the runtime has it, else `Math.random` | `IRandomProvider` |
| `asNative((native) => native.withSource(mathRandomSource))` | `Math.random` only | `IRandomProvider` |
| `asNative((native) => native.withSource(cryptoRandomSource))` | `crypto.getRandomValues` only | `IRandomProvider` |
| `asNative().conformTo("secure")` | `crypto.getRandomValues` only | `ISecureRandomProvider` |

Where values must not be guessed, such as tokens or invite codes, ask for an `ISecureRandomProvider`: only `conformTo("secure")` builds one, so a best effort, `Math.random` or seeded provider is rejected at compile time.

## Deterministic providers

`@solidora/random/deterministic` builds providers that always give the same values. Pick a mode first; a mode that needs inputs takes a function that sets them.

### Arranged

`asArranged((arrange) => …)` declares the values to return. Each role has a fixed method and a sequence method:

| declares | fixed | sequence |
| --- | --- | --- |
| `generate()` | `withFixedGeneratedValue(42)` | `withGeneratedValueSequence([1, 6, 6])` |
| `generateMany()` | `withFixedManyGeneratedValues([1, 6])` | `withManyGeneratedValuesSequence([[1, 6], [3]])` |
| `pick()` | `withFixedPickedIndex(1)` | `withPickedIndexSequence([2, 0])` |
| `pickMany()` | `withFixedManyPickedIndexes([2, 0])` | `withManyPickedIndexesSequence([[2, 0], [1]])` |
| `happens()` | `withFixedHappensOutcome(true)` | `withHappensOutcomeSequence([true, false])` |
| `shuffle()`, `toShuffled()` | `withFixedShuffleOrder([2, 0, 1])` | `withShuffleOrderSequence([[2, 0, 1], [0, 1]])` |

A fixed role returns its value on every call. A sequence returns its values in order; its `whenExhausted` option is `"throw"` (the default), `"cycle"` or `"repeatLast"`. `create()` returns only the roles you declared, so calling an undeclared method fails to compile. A declared value must be one the native provider could return for the same call, otherwise the call throws a `RangeError`.

```ts
const random = createRandomProvider()
  .asArranged((arrange) =>
    arrange.withGeneratedValueSequence([1, 6], { whenExhausted: "repeatLast" }),
  )
  .create();
```

### Seeded

`asDrivenBy((drive) => drive.withSeed(seed))` draws from a pseudorandom generator. The same seed gives the same values on every runtime.

```ts
import {
  createRandomProvider,
  mulberry32PseudoRandomAlgorithm,
} from "@solidora/random/deterministic";

const random = createRandomProvider()
  .asDrivenBy((drive) => drive.withSeed(42))
  .create();
const level = createRandomProvider()
  .asDrivenBy((drive) => drive.withSeed("level-1").withAlgorithm(mulberry32PseudoRandomAlgorithm))
  .create();
```

The seed is required. The default algorithm is `sfc32`, and that default will not change. `mulberry32` is smaller and faster, with a shorter period.

`asDrivenBy((drive) => drive.withSource(source))` derives the values from a deterministic byte source instead, such as the `secureRandomness` of a deterministic [`@solidora/cryptography`](/typescript/cryptography/) provider.

### Test doubles for secure code

To test code that asks for an `ISecureRandomProvider`, add `.conformTo("secure")` after an arranged or driven mode: the values stay the declared or derived ones, only the type changes.

## Example: retry with backoff and jitter

Randomness and time are both injected, so the test controls the delays exactly.

```ts
import type { IRandomNumberGenerator } from "@solidora/random";
import type { ITimeProvider } from "@solidora/time";

export async function retry<T>(
  operation: () => Promise<T>,
  random: IRandomNumberGenerator,
  time: ITimeProvider<Date>,
  attempts = 5,
): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await operation();
    } catch (error) {
      if (attempt + 1 >= attempts) throw error;
      const cap = 100 * 2 ** attempt; // "full jitter": anywhere between 0 and the cap
      const milliseconds = random.generate({ atLeast: 0, atMost: cap, as: "whole" });
      await time.scheduler.timers.wait({ milliseconds });
    }
  }
}
```

## Links

- [API reference](/typescript/random/api/)
- [Source on GitHub](https://github.com/solidora/random-ts)
- [npm](https://www.npmjs.com/package/@solidora/random) and [JSR](https://jsr.io/@solidora/random)
