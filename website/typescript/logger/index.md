---
replaces: "`console`"
---

# @solidora/logger ([v0.1.0-typescript](https://github.com/solidora/logger-ts/tree/logger-v0.1.0))

[`@solidora/logger`](https://npmx.dev/package/@solidora/logger) makes logging an injectable dependency. Code that has something to report receives a provider instead of calling `console` or a logging library directly. The console, your functions or your logging tool in production. In tests, a list of entries to read.

ESM and CommonJS, tree-shakable, for Node, browsers, Deno, Bun and Workers.

::: warning Pre-1.0
`@solidora/logger` is still before its first major version and may get breaking changes.
:::

## Install

::: code-group

```bash [npm]
npm install @solidora/logger
```

```bash [deno]
deno add jsr:@solidora/logger
```

:::

## Quick start

```ts
import { createLoggerProvider, type ILoggerProvider } from "@solidora/logger";

class PaymentService {
  constructor(private readonly logger: ILoggerProvider) {}

  pay(amount: number) {
    if (amount <= 0) {
      this.logger.error("Payment refused", { amount });
      return false;
    }
    this.logger.info("Paid", { amount });
    return true;
  }
}

const logger = createLoggerProvider()
  .asNative((native) => native.withConsoleForwarding())
  .create();
new PaymentService(logger).pay(20);
```

In tests, read the entries:

```ts
import { createLoggerProvider } from "@solidora/logger/deterministic";

const logger = createLoggerProvider().asArranged().create();
new PaymentService(logger).pay(0);
expect(logger.entries).toEqual([
  { level: "error", message: "Payment refused", data: { amount: 0 } },
]);
```

## Logging

There is one method per level, from the most serious to the most detailed:

| Method                 | To log                                          |
| ---------------------- | ----------------------------------------------- |
| `error(message, data)` | A failure                                       |
| `warn(message, data)`  | Something unexpected that isn't a failure       |
| `info(message, data)`  | A normal event                                  |
| `debug(message, data)` | A detail that helps to find a bug               |
| `trace(message, data)` | The finest details                              |

- `data` is optional: an object, an `Error` or anything else. A message takes at most one, so put several in an object.
- `log(level, message, data)` is for a level known only at run time. It does the same as the method of that level.
- Each method also works on its own: `const { error } = logger`.
- Logging doesn't wait: every method returns once the destinations were called.

## Native mode

`asNative()` sends the messages to the destinations you declare, and nowhere else. It needs at least one, and a level without any is silent.

### The console

`withConsoleForwarding()` calls the console method of the same name as the level. It takes every level, or only some:

```ts
createLoggerProvider()
  .asNative((native) => native.withConsoleForwarding({ levels: ["error", "warn"] }))
  .create();
```

`console.trace()` prints a stack trace with each message: leave `"trace"` out of the levels if you don't want it.

### Your functions

`withError`, `withWarn`, `withInfo`, `withDebug` and `withTrace` give a level its own callback. `withLog` receives every level without one: never both for the same message.

```ts
createLoggerProvider()
  .asNative((native) =>
    native
      .withError((message, data) => sendAlert(message, data)) // this level only
      .withLog((level, message, data) => keep(level, message, data)) // the others
      .withConsoleForwarding({ levels: ["error"] }), // also in the console
  )
  .create();
```

The console comes first, so a callback that throws doesn't lose the message.

::: warning Promises are not awaited
A promise that a callback returns is ignored. A callback that sends messages to a server must handle its own failures, and what it still has to send must be flushed before the program ends.
:::

A callback that needs a stack trace can read `new Error().stack`: it runs inside the call to the logger.

### Your logging tool

One callback is enough to plug in a tool. With [pino](https://github.com/pinojs/pino), the data comes first:

```ts
import pino from "pino";

const tool = pino();
const logger = createLoggerProvider()
  .asNative((native) =>
    native.withLog((level, message, data) => tool[level](data, message)),
  )
  .create();
```

[winston](https://github.com/winstonjs/winston) has no `trace` level by default, so give it another one:

```ts
import winston from "winston";

const tool = winston.createLogger({ transports: [new winston.transports.Console()] });
const logger = createLoggerProvider()
  .asNative((native) =>
    native
      .withLog((level, message, data) => tool.log(level, message, data))
      .withTrace((message, data) => tool.silly(message, data)),
  )
  .create();
```

The tool still decides which levels it keeps: both ignore the most detailed ones by default.

## Arranged mode

`@solidora/logger/deterministic` calls no console. `asArranged()` keeps every message in `entries`, oldest first, as `{ level, message, data }`. An entry has no `data` when the call gave none.

`data` is the object that was logged, not a copy: if the code changes it later, the entry shows the change.

The callbacks of the native mode are there too, all optional. For instance, to refuse any error in a test:

```ts
const logger = createLoggerProvider()
  .asArranged((arrange) =>
    arrange.withError((message) => {
      throw new Error(`Unexpected error: ${message}`);
    }),
  )
  .create();
```

The entry is kept before its callback runs, so it is there even if the callback throws.

## Errors

- `TypeError`: a wrong argument, an unknown level, or a native provider without any destination.
- `RangeError`: an empty list of levels for the console.
- Whatever a callback throws reaches the code that logged.

## Links

- [API reference](/typescript/logger/api/)
- [Source on GitHub](https://github.com/solidora/logger-ts)
- [npm](https://npmx.dev/package/@solidora/logger) and [JSR](https://jsr.io/@solidora/logger)
