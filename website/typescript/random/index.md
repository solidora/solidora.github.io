---
replaces: "`Math.random()`, `crypto.getRandomValues()`"
---

# @solidora/random ([v0.3.1-typescript](https://github.com/solidora/random-ts/tree/random-v0.3.1))

[`@solidora/random`](https://npmx.dev/package/@solidora/random) makes randomness an injectable dependency. Code that draws a number, picks an item, shuffles a list or rolls for an event receives a provider instead of calling `Math.random()` or `crypto.getRandomValues()`. Random or secure in production, deterministic in tests.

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

`as: "whole"` draws among the integers inside the range, so the bounds don't have to be integers: `{ atLeast: 0.5, atMost: 3.2, as: "whole" }` draws 1, 2 or 3. Whole draws use rejection sampling, with no modulo bias.

A `RangeError` is thrown when the range holds no value, when the lower bound is above the upper one, when a bound is `NaN` or infinite, or when a whole range goes beyond safe integers.

### `generateMany({ count, lower, upper, as, distinct })`

Draws `count` numbers from the same ranges as `generate`. With `distinct: true`, they are all different, and every set of values is equally likely.

```ts
random.generateMany({ count: 5, atLeast: 1, atMost: 6, as: "whole" }); // five dice, e.g. [2, 2, 1, 3, 5]
random.generateMany({ count: 6, atLeast: 1, atMost: 49, as: "whole", distinct: true }); // a lottery draw
```

`count: 0` returns `[]`. A distinct draw throws a `RangeError` when the range holds fewer than `count` values.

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

Chances are non-negative integers and need not add up to 100: above, "heads" comes out 3 times out of 4. An empty `from`, or chances adding up to 0, throws a `RangeError`.

### `pickMany({ from, count, distinct })`

Picks `count` items, plain or weighted as with `pick`. With `distinct: true`, each position of `from` is picked at most once, so two equal items can still both come out.

```ts
random.pickMany({ from: players, count: 2, distinct: true }); // two different players
random.pickMany({ from: ["red", "green", "blue"], count: 10 }); // repeats allowed
```

`count: 0` returns `[]`. A distinct pick throws a `RangeError` when `from` has fewer than `count` items with chances above 0.

### `shuffle({ from })` and `toShuffled({ from })`

`shuffle` reorders `from` in place. `toShuffled` returns a shuffled copy, so it also takes a readonly array. Every order is equally likely (Fisher-Yates).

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

`chances` and `outOf` are integers, with `0 ≤ chances ≤ outOf` and `outOf` above 0.

## Example: a component that rolls a dice

A component that needs a single kind of draw can ask for the matching interface. The test declares the result, and the provider checks that it fits the range:

```ts
import type { IRandomNumberGenerator } from "@solidora/random";

class Board {
  constructor(private readonly random: IRandomNumberGenerator) {}

  move(position: number): number {
    return position + this.random.generate({ atLeast: 1, atMost: 6, as: "whole" });
  }
}
```

```ts
import { createRandomProvider } from "@solidora/random/deterministic";

const board = new Board(
  createRandomProvider()
    .asArranged((arrange) => arrange.withFixedGeneratedValue(4))
    .create(),
);
expect(board.move(10)).toBe(14);
```

If the component doesn't need to know the range, it can take a plain function instead, such as `rollDice: () => number`. Production passes `() => random.generate({ atLeast: 1, atMost: 6, as: "whole" })`, and a test passes `() => 4`.

## Native sources

`createRandomProvider().asNative()` draws from one source, and only that one:

| Builder | Draws from | Builds |
| --- | --- | --- |
| `asNative()` | `crypto.getRandomValues` when the runtime has it, else `Math.random` | `IRandomProvider` |
| `asNative((native) => native.withSource(mathRandomSource))` | `Math.random` only | `IRandomProvider` |
| `asNative((native) => native.withSource(cryptoRandomSource))` | `crypto.getRandomValues` only | `IRandomProvider` |
| `asNative().conformTo("secure")` | `crypto.getRandomValues` only | `ISecureRandomProvider` |

The default is fine for games, jitter or sampling, but it promises nothing: it may fall back to `Math.random`, which is guessable.

### Secure randomness

Where values must not be guessed, such as tokens or invite codes, ask for an `ISecureRandomProvider`: only `conformTo("secure")` builds one, so a best effort, `Math.random` or seeded provider is rejected at compile time.

```ts
import { createRandomProvider, type ISecureRandomProvider } from "@solidora/random";

class InviteCodes {
  constructor(private readonly random: ISecureRandomProvider) {}

  create(): string {
    return this.random.pickMany({ from: [..."ABCDEFGHJKMNPQRSTUVWXYZ23456789"], count: 10 }).join("");
  }
}

const codes = new InviteCodes(createRandomProvider().asNative().conformTo("secure").create());
```

There is no fallback: `create()` throws a `TypeError` where the runtime lacks `crypto.getRandomValues`. Code that needs only some roles can ask for them with the mark, such as `IRandomPicker & ISecureRandom`.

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

A fixed role returns its value on every call. A sequence returns its values in order; its `whenExhausted` option is `"throw"` (the default), `"cycle"` or `"repeatLast"`. `create()` returns only the roles you declared, so calling an undeclared method fails to compile. Fixed and sequence roles mix on one provider.

A declared value must be one the native provider could return for the same call, otherwise the call throws a `RangeError`. A fixed value of 42 fits `atMost: 42` but not `atMost: 41`, and a picked index must exist in `from` and have chances above 0.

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

To vary the runs of a test, pass a seed that changes and log it, for example `withSeed(Date.now())`: a failing run can then be replayed. Adding or removing a call shifts the values that come after it.

### Driven by bytes

`asDrivenBy((drive) => drive.withSource(source))` derives the values from a byte source instead of a seed. The `secureRandomness` of a deterministic [`@solidora/cryptography`](/typescript/cryptography/) provider is one, so a single source can drive both packages in a test:

```ts
import { createCryptographyProvider } from "@solidora/cryptography/deterministic";
import { createRandomProvider } from "@solidora/random/deterministic";

const cryptography = createCryptographyProvider()
  .asArranged((arrange) => arrange.withFixedRandomBytes(new Uint8Array([1, 2, 3, 4])))
  .create();
const random = createRandomProvider()
  .asDrivenBy((drive) => drive.withSource(cryptography.secureRandomness))
  .create();
```

The values are only as deterministic as the source, so don't give it a native one in a test. A seed and a source don't mix: using both fails to compile.

### Test doubles for secure code

To test code that asks for an `ISecureRandomProvider`, add `.conformTo("secure")` after an arranged or driven mode: the values stay the declared or derived ones, only the type changes.

```ts
const codes = new InviteCodes(
  createRandomProvider()
    .asDrivenBy((drive) => drive.withSeed(42))
    .conformTo("secure")
    .create(),
);
```

## Example: retry with backoff and jitter

Randomness and time are both injected, so the test controls the delays exactly.

```ts
import type { IRandomNumberGenerator } from "@solidora/random";
import type { ITimeProvider } from "@solidora/time";

export async function retry<T>(
  operation: () => Promise<T>,
  random: IRandomNumberGenerator,
  time: ITimeProvider<Temporal.ZonedDateTime>,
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

## Errors

- `RangeError`: a range that holds no value, nothing to pick from, a declared value that doesn't fit the call, or a used-up sequence.
- `TypeError`: a wrong or missing option, or no `crypto.getRandomValues` for a secure provider.

## Links

- [API reference](/typescript/random/api/)
- [Source on GitHub](https://github.com/solidora/random-ts)
- [npm](https://npmx.dev/package/@solidora/random) and [JSR](https://jsr.io/@solidora/random)
