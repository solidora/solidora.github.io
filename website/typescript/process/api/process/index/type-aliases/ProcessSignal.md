[@solidora/process](../../index.md) / [index](../index.md) / ProcessSignal

# Type Alias: ProcessSignal

> **ProcessSignal** = `"SIGTERM"` \| `"SIGKILL"` \| `"SIGINT"` \| `"SIGHUP"` \| `"SIGUSR1"` \| `"SIGUSR2"`

A signal to send to a program: `"SIGTERM"` asks it to end, `"SIGKILL"` ends it by force,
`"SIGINT"` interrupts it as Ctrl+C does, `"SIGHUP"` tells it that its terminal is gone, or for
many servers to reload, and each program chooses what `"SIGUSR1"` and `"SIGUSR2"` do.
