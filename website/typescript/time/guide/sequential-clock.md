# Sequential Clock

Returns the instants you declare, in order. Declare them with
`withTimeSequence()` inside `asArranged()`, from `@solidora/time/deterministic`.

Each call to `clock.utcNow()` or `clock.localNow()` **returns the next instant
of the list**. Unlike with the manual clock, reading time is what moves it, and
any due timer callback runs synchronously, in-line, as a side effect of that
read. Use `clock.timestampNow()` when you only need a value to compute with: it
never consumes an instant and never runs a callback.

```ts
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-temporal";

const timeProvider = createTimeProvider(adapter)
  .asArranged((arrange) =>
    arrange.withTimeSequence([
      "2026-01-01T00:00:01.000Z",
      "2026-01-01T00:00:02.000Z",
      "2026-01-01T00:00:03.000Z",
    ]),
  )
  .create();

timeProvider.clock.utcNow(); // 00:00:01
timeProvider.clock.utcNow(); // 00:00:02
timeProvider.clock.utcNow(); // 00:00:03
timeProvider.clock.utcNow(); // throws a RangeError: every instant was returned
```

## When the sequence is exhausted

The `whenExhausted` option says what a read does once every instant was returned:

| `whenExhausted` | Next read |
| --- | --- |
| `"throw"` (default) | throws a `RangeError` |
| `"cycle"` | starts over from the first instant |
| `"repeatLast"` | keeps returning the last instant |

```ts
createTimeProvider(adapter)
  .asArranged((arrange) =>
    arrange.withTimeSequence(["2026-01-01T00:00Z", "2026-01-02T00:00Z"], {
      whenExhausted: "repeatLast",
    }),
  )
  .create();
```

## How the clock reaches an instant

Each read is a move: a backward instant snaps the wall clock and a forward one
flows, firing due timers at their own times. Give an item as `{ time, as }` to
pick `"flow"`, `"sleep"` or `"snap"` yourself. See
[Moving the Clock](/typescript/time/guide/moving-the-clock#sequential-clock).

## Reads inside timer callbacks

A timer callback that reads the clock consumes an instant too, and that read
moves the clock again, inside the callback, firing more timers. To keep those
reads from moving it, pause time from a callback nesting depth on:

```ts
createTimeProvider(adapter)
  .asArranged((arrange) =>
    arrange.withTimeSequence(["2026-01-01T00:00:00.000Z", "2026-01-01T00:00:10.000Z"], {
      pausedFromDepth: 1,
    }),
  )
  .create();
```

| `pausedFromDepth`    | Which reads consume an instant                                                          |
| -------------------- | --------------------------------------------------------------------------------------- |
| `Infinity` (default) | every read                                                                              |
| `1`                  | only reads made outside any timer callback; a callback reads its own due time           |
| `2`                  | also reads in callbacks fired by such a read, but not reads in the callbacks those fire |

With `1`, a callback that reads the clock during a `sleep` can't make other
overdue intervals catch up, since its read moves nothing.

Use this clock for tests that assert on a _sequence_ of changing timestamps read
from the same code path (e.g. a function that stamps `createdAt` then
`updatedAt` a moment later) without modelling elapsed time the way the
[manual clock](/typescript/time/guide/manual-clock) does.
