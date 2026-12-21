[@solidora/random](../../index.md) / [index](../index.md) / bestEffortRandomSource

# Variable: bestEffortRandomSource

> `const` **bestEffortRandomSource**: [`IBestEffortRandomSource`](../interfaces/IBestEffortRandomSource.md)

`crypto.getRandomValues` where the runtime has it, else `Math.random`. It may fall back, so it
is never typed as secure. The default of `asNative()`.
