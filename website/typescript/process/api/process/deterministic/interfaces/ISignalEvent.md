[@solidora/process](../../index.md) / [deterministic](../index.md) / ISignalEvent

# Interface: ISignalEvent

Waits until this signal is received. One received earlier is kept until then. One that no event
left waits for ends the program with 128 + its number, as the system does.

## Properties

### signal

> `readonly` **signal**: `"SIGTERM"` \| `"SIGINT"` \| `"SIGHUP"` \| `"SIGUSR1"` \| `"SIGUSR2"`

Any but `"SIGKILL"`, which a program never sees.
