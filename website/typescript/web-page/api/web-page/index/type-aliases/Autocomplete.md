[@solidora/web-page](../../index.md) / [index](../index.md) / Autocomplete

# Type Alias: Autocomplete

> **Autocomplete** = `"on"` \| `"off"` \| \`$\{"" \| "shipping " \| "billing "\}$\{typeof FIELDS\[number\] \| ContactField \| \`$\{typeof PLACES\[number\]\} $\{ContactField\}\`\}\`

What a browser can fill a field with, e.g. `"email"`, `"work email"` or `"shipping postal-code"`.
`"off"` asks it not to.
