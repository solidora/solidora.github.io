[@solidora/time-addon-idle](../../index.md) / [index](../index.md) / WithIdleApi

# Type Alias: WithIdleApi

> **WithIdleApi** = `object`

Adds `scheduler.idle` exposing [IIdleApi](../interfaces/IIdleApi.md).

## Properties

### scheduler

> **scheduler**: `object`

#### idle

> **idle**: [`IIdleApi`](../interfaces/IIdleApi.md)

Schedules work for host idle time; deterministic time providers wait for explicit drain.
