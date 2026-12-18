---
order: 2
replaces: "`Math.random()`"
---

# Random

[`@solidora/random`](https://www.npmjs.com/package/@solidora/random) makes randomness an injectable dependency. Code that draws a number, picks an item, shuffles a list or rolls for an event receives a provider instead of calling `Math.random()`. Random or pseudo-random in production, deterministic in tests.

Zero runtime dependencies, ESM and CommonJS, tree-shakable, for Node, browsers, Deno and Bun.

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

const loot = new LootTable(createRandomProvider().create());
```

```ts
import { createRandomProvider } from "@solidora/random/deterministic";

const loot = new LootTable(createRandomProvider().asFixed().withPickedIndex(2).create());
expect(loot.drop()).toBe("epic");
```

## API

Every method takes one options object. Each method also has its own interface, so code can ask for only what it uses: `IRandomNumberGenerator` (`generate`), `IRandomPicker` (`pick`), `IRandomShuffler` (`shuffle`, `toShuffled`) and `IRandomEventDecider` (`happens`). `IRandomProvider` extends all four.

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

## Deterministic providers

`@solidora/random/deterministic` builds providers that always give the same values.

### Fixed and sequential

| scripts | fixed builder | sequential builder |
| --- | --- | --- |
| `generate()` | `withGeneratedValue(42)` | `withGeneratedValues([1, 6, 6])` |
| `pick()` | `withPickedIndex(1)` | `withPickedIndexes([2, 0])` |
| `happens()` | `withHappensBeing(true)` | `withHappensBeing([true, false])` |
| `shuffle()`, `toShuffled()` | `withShuffleOrder([2, 0, 1])` | `withShuffleOrders([[2, 0, 1], [0, 1, 2]])` |

A fixed provider returns its value on every call. A sequential one returns its values in order, then repeats the last one. `create()` returns only the roles you scripted, so calling an unscripted method fails to compile. A scripted value must be one the real provider could return for the same call, otherwise the call throws a `RangeError`.

### Seeded

`asSeeded()` draws from a pseudorandom generator. The same seed gives the same values, in every release and on every runtime.

```ts
import {
  createRandomProvider,
  mulberry32PseudoRandomAlgorithm,
} from "@solidora/random/deterministic";

const random = createRandomProvider().asSeeded().withSeed(42).create();
const level = createRandomProvider()
  .asSeeded()
  .withSeed("level-1")
  .withAlgorithm(mulberry32PseudoRandomAlgorithm)
  .create();
```

The default algorithm is `sfc32`, and that default will not change. `mulberry32` is smaller and faster, with a shorter period.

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
