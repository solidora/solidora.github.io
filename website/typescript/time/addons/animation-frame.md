# @solidora/time-addon-animation-frame ([v0.3.0-typescript](https://github.com/solidora/time-ts/tree/time-addon-animation-frame-v0.3.0))

[`@solidora/time-addon-animation-frame`](https://npmx.dev/package/@solidora/time-addon-animation-frame)
adds a `scheduler.animation` facade exposing `scheduleFrame`, backed by the host's
real display refresh on a native time provider and by simulated frames on a
deterministic one. Like every [addon](/typescript/time/addons/) it composes in with
`.use(addon())` and ships two entry points:

```ts
import { createTimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-temporal";
import { addon } from "@solidora/time-addon-animation-frame";

const timeProvider = createTimeProvider(adapter).use(addon()).asNative().create();

const handle = timeProvider.scheduler.animation.scheduleFrame(() => draw());
handle.dispose();
```

`scheduleFrame` matches the native `requestAnimationFrame` contract: it fires
**once**, not repeatedly, and passes the callback the frame time on the
[`clock.monotonicNow()`](/typescript/time/api/) timeline. Call it again from inside the callback to keep
animating. `handle.dispose()` is a no-op if the frame already ran or was
already cancelled. The handle is an `IScheduledHandle`, the same type every
other `@solidora/time` timer returns.

## Simulated frames

On a deterministic time provider, frames are simulated against the runtime's own
clock: a registered callback fires once "now" has moved forward by at least one
frame duration, and receives `clock.monotonicNow()` at that point. So a whole animation plays out inside `moveBy()`, with no real
waiting and no dependence on a display:

```ts
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-temporal";
import { addon } from "@solidora/time-addon-animation-frame/deterministic";

const timeProvider = createTimeProvider(adapter)
  .use(addon({ hostFramesRate: 90 })) // simulate 90 FPS instead of the default 60
  .asManual()
  .create();

let frames = 0;
const tick = () => {
  frames++;
  timeProvider.scheduler.animation.scheduleFrame(tick);
};
timeProvider.scheduler.animation.scheduleFrame(tick);

timeProvider.clock.moveBy({ milliseconds: 100 }); // 8 frames at 90 FPS
```

`hostFramesRate` is an option of the deterministic addon. It defaults to `60`, and
`addon()` throws on a rate that is zero or negative.

`scheduler.animation.pendingCount` counts the frames waiting to fire. Frames
are not timers: `scheduler.timers.pendingCount`, `moveTo("nextTimer")` and
`moveUntil("noTimers")` skip them, while `moveBy()` fires them — see
[Moving the Clock](/typescript/time/guide/moving-the-clock#stepping-through-timers).

## Where the API isn't available

The native addon **throws** if the host has
no `requestAnimationFrame`/`cancelAnimationFrame` — plain Node.js, for instance.
That surfaces at `.create()`, not at the first frame request. The deterministic
addon never touches the host API, so it works everywhere, which is what makes
animation logic testable off a browser.

## Composing two independently configured instances

`addon` is a factory function: every call returns a fresh addon, so two
time providers with different frame rates never share state:

```ts
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-temporal";
import { addon } from "@solidora/time-addon-animation-frame/deterministic";

const fast = createTimeProvider(adapter)
  .use(addon({ hostFramesRate: 120 }))
  .asManual()
  .create();
const slow = createTimeProvider(adapter)
  .use(addon({ hostFramesRate: 24 }))
  .asManual()
  .create();
```

## The types

Inference covers ordinary use. If you need to write a type down, the addon
exports `IAnimationFrameApi` (the `scheduler.animation` facade) and
`WithAnimationFrameApi` for naming a time provider with this addon composed
in. Frame handles are the same `IScheduledHandle` every `@solidora/time`
timer returns — there's no addon-specific handle type:

```ts
import type { ITimeProvider } from "@solidora/time";
import type {
  IAnimationFrameApi,
  WithAnimationFrameApi,
} from "@solidora/time-addon-animation-frame";

function animate(
  tp: ITimeProvider<Temporal.ZonedDateTime> & WithAnimationFrameApi<Temporal.ZonedDateTime>,
) {
  tp.scheduler.animation.scheduleFrame(() => {});
}
```

From `/deterministic`, `IAnimationFrameApi` and `WithAnimationFrameApi` add
`pendingCount`.

## With the compat addon

Add [`addon-compat`](/typescript/time/addons/compat) too, in any order, and its facade also gets
`requestAnimationFrame`/`cancelAnimationFrame`, delegating to
`scheduleFrame` and to the handle's `dispose()`:

```ts
const tp = createTimeProvider(adapter).use(compat()).use(addon()).asNative().create();
tp.compat.cancelAnimationFrame(tp.compat.requestAnimationFrame(() => draw()));
```

The created provider's type has these two only when both addons are used. Code that receives the
provider names them with `WithCompatAnimationFrameAliases`, from `@solidora/time-addon-compat`.
