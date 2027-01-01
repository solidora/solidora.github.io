---
replaces: "`document`, `window`"
---

# @solidora/web-page ([v0.2.0-typescript](https://github.com/solidora/web-page-ts/tree/web-page-v0.2.0))

[`@solidora/web-page`](https://npmx.dev/package/@solidora/web-page) makes the page an injectable dependency. Code that finds elements, changes them, and reacts to clicks, typing or shortcuts receives a provider instead of calling `document` and `window` directly. The page of the browser in production. A page in memory in tests, where your test is the actor.

ESM and CommonJS, tree-shakable, for browsers. The deterministic provider also runs in Node, Deno, Bun and Workers.

::: warning Pre-1.0
`@solidora/web-page` is still before its first major version and may get breaking changes. If you come from 0.1.0, [see how to upgrade](https://github.com/solidora/web-page-ts/blob/web-page-v0.2.0/packages/core/UPGRADING.md).
:::

## Install

::: code-group

```bash [npm]
npm install @solidora/web-page
```

```bash [deno]
deno add jsr:@solidora/web-page
```

:::

Or [try it online](https://stackblitz.com/github/solidora/web-page-ts/tree/web-page-v0.2.0/playground), without installing anything.

## Quick start

```ts
import { createWebPageProvider, type IWebPageProvider } from "@solidora/web-page";

class TaskList {
  constructor(page: IWebPageProvider, save: (tasks: readonly string[]) => void) {
    const name = page.get("input#name");
    const tasks = page.get("ul#tasks");

    page.get("button#add").onClick(() => {
      tasks.content.add("li", { class: "task" }, (task) => task.withText(name.value));
      name.value = "";
    });
    tasks.onClick("li", ({ element }) => element.remove());
    page.onKeyDown("ControlOrMeta+S", (event) => {
      event.skipBrowserAction();
      save(tasks.getAll("li").map((task) => task.content.text));
    });
  }
}

// use the page of the browser
new TaskList(createWebPageProvider().asNative().create(), (tasks) => send(tasks));
```

In tests, declare what the page contains, then be the actor:

```ts
import { createWebPageProvider } from "@solidora/web-page/deterministic";

it("adds, removes and saves tasks", () => {
  // create a page in memory
  const page = createWebPageProvider()
    .asManual((manual) =>
      manual.withInitialBody((body) =>
        body
          .with("input", { id: "name" })
          .with("button", { id: "add" })
          .with("ul", { id: "tasks" }, (tasks) =>
            tasks.with("li", (task) => task.withText("Buy bread")),
          ),
      ),
    )
    .create();
  const save = vi.fn();
  new TaskList(page, save);

  // do what a user does
  page.get("input#name").actor.type("Call Ada");
  page.get("button#add").actor.click();
  page.getAll("ul#tasks > li")[0].actor.click(); // removes "Buy bread"
  page.actor.press("Control+S");

  expect(save).toHaveBeenCalledWith(["Call Ada"]);
});
```

::: info A small part of the DOM
The provider only covers a small part of the DOM, with an API of its own. In tests, the page in memory has no layout, no style sheets and no HTML parser: only a real browser can tell whether a button is visible. Components of a framework that uses the DOM by itself, such as React or Vue, still need the tools made for them.
:::

## Elements

An element is found by its kind, which gives its type, and by a CSS selector for more. Kinds are the HTML tag names, but for `"checkbox"` and `"radio"`, which are inputs in HTML.

| Method                                        | Gives                                                                 |
| --------------------------------------------- | --------------------------------------------------------------------- |
| `get("kind#id")`                              | The element. Throws when it is missing                                |
| `get(kind, { id })`                           | The same, for any id                                                  |
| `getAll(kind)`                                | Every element of this kind, in page order: elements also have it      |
| `getAll(kind, filter)`                        | Those that have some classes and attributes                           |
| `getAll(selector)`                            | Every element that a selector finds, e.g. `"ul#tasks > li.done"`      |
| `element.getAll("li", { level: "children" })` | Only what is directly inside: the default level is `"descendants"`    |
| `element.closest(kind)`                       | The element itself or its nearest parent of this kind, or `undefined` |
| `element.matches(selector)`                   | Whether the selector finds this element                               |

`get` also throws when the element is of another kind. For an element that may be missing, use the list, which is then empty:

```ts
const [banner] = page.getAll("div#banner");
banner?.remove();
```

### Selectors

TypeScript reads the selector: its last part gives the type of the elements, and a mistake doesn't compile.

```ts
page.get("input#name").value;
page.get(`li#task-${number}`).remove();
page.getAll("checkbox.urgent").filter(({ checked }) => checked);
page.getAll("ul#tasks > li.done").forEach((task) => task.remove());
page.getAll('a[target="_blank"]').forEach((link) => (link.rel = "noopener"));
page.getAll("select, textarea").map(({ value }) => value);
```

| Selector             | Finds                                                                         |
| -------------------- | ----------------------------------------------------------------------------- |
| `li`                 | A kind: each part starts with one                                             |
| `li#first`           | With this id                                                                  |
| `input[type='date']` | An input of this type, with [its own types](#inputs)                          |
| `li.done.urgent`     | With these classes, which come after the id                                   |
| `input[required]`    | With this attribute, which comes after the classes                            |
| `a[target="_blank"]` | With this exact value, in double or single quotes                             |
| `a[href^="https"]`   | With a value that starts so. `$=` is for its end, and `*=` for any part of it |
| `li:not(.done)`      | Without this class, or this attribute: `:not([title])`. It comes last         |
| `ul#tasks button`    | Inside, at any depth                                                          |
| `ul#tasks > li`      | Directly inside, with one space on each side                                  |
| `input, textarea`    | What any of them finds, in page order                                         |

The rest of CSS is not there: no `*`, no `+` or `~`, no `:first-child` or other pseudo-class. An attribute is not what the user typed or checked since: for that, filter the list, as above.

As in the DOM, `element.getAll("ul li")` gives what is inside of the element, but its `ul` can be a parent of it.

### What a selector can't say

Ids, classes and values with characters that CSS uses go outside of the selector:

```ts
page.get("li", { id: "1.2" });
page.getAll("li", { classes: ["done", "md:flex"] });
page.getAll("a", { attributes: { title: 'Say "hi"', target: true } });
```

Elements must have all of it. `true` is for an attribute that is there, whatever its value: `{ "aria-hidden": true }` also finds `aria-hidden="false"`, and `{ "aria-hidden": "true" }` doesn't.

### Using an element

```ts
const country = page.get("select#country");
country.value = "BE"; // the code chooses: no event
country.focus(); // also unfocus
country.classes.toggle("known"); // also add, remove, has, getAll and clear
country.style.set({ "background-color": "gold" }); // the names of CSS
country.attributes.set({ "data-task": 3 }); // yours: their name has a dash
country.aria.label = "Country";
```

- `style` and `attributes` have `set`, `get`, `getOrNone`, `has`, `getAll`, `remove` and `clear`. `set` changes what it names and keeps the rest. `get` throws when the value is missing, `getOrNone` gives `undefined`.
- `style` is what is written on the element itself: it knows nothing of your style sheets.

## Attributes

The usual attributes of HTML are properties, typed by the kind. When missing, a text is empty, a boolean is `false` and a number is `undefined`, unless said otherwise below. Setting `undefined` removes a text or a number:

| Kind                 | Properties                                                                                                                                                                                                 |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Every element        | `id`, `title`, `lang`, `dir`, `tabIndex`, `accessKey`, `hidden`, `inert`, `autofocus`, `popover`, `contentEditable`, `draggable`, `spellcheck`, `translate`, `autocapitalize`, `inputMode`, `enterKeyHint` |
| `a`                  | `href`, `target`, `rel`, `download`, `hreflang`, `type`, `ping`, `referrerPolicy`                                                                                                                          |
| `img`                | `src`, `alt`, `width`, `height`, `srcset`, `sizes`, `useMap`, `isMap`, `loading`, `decoding`, `fetchPriority`, `crossOrigin`, `referrerPolicy`                                                             |
| `audio`, `video`     | `src`, `controls`, `autoplay`, `loop`, `preload`, `crossOrigin`, and on `video` `poster`, `width`, `height`, `playsInline`                                                                                 |
| `iframe`             | `src`, `srcdoc`, `name`, `width`, `height`, `allow`, `allowFullscreen`, `sandbox`, `loading`, `referrerPolicy`                                                                                             |
| `canvas`             | `width`, `height`                                                                                                                                                                                          |
| `form`               | `name`, `action`, `method`, `enctype`, `acceptCharset`, `target`, `rel`, `autocomplete`, `noValidate`                                                                                                      |
| `label`, `output`    | `htmlFor`, and on `output` `name`, `form`                                                                                                                                                                  |
| `input`, `textarea`  | `value`, `name`, `form`, `placeholder`, `autocomplete`, `required`, `readOnly`, `disabled`, `minLength`, `maxLength`, `dirName`                                                                            |
| `input`              | also `type`, `accept`, `capture`, `list`, `pattern`, `size`, `min`, `max`, `step`, `multiple`, and `src`, `alt`, `width`, `height` for an image                                                            |
| `textarea`           | also `rows`, `cols`, `wrap`                                                                                                                                                                                |
| `select`             | `value`, `name`, `form`, `autocomplete`, `required`, `multiple`, `size`, `disabled`                                                                                                                        |
| `checkbox`, `radio`  | `checked`, `name`, `form`, `required`, `disabled`, and `value` on `radio`                                                                                                                                  |
| `button`             | `type`, `name`, `value`, `form`, `disabled`, `popoverTarget`, `popoverTargetAction`                                                                                                                        |
| `button`, `input`    | `formAction`, `formEnctype`, `formMethod`, `formNoValidate`, `formTarget`                                                                                                                                  |
| `option`, `optgroup` | `label`, `disabled`, and `value` on `option`                                                                                                                                                               |
| `fieldset`           | `name`, `form`, `disabled`                                                                                                                                                                                 |
| `details`, `dialog`  | `open`                                                                                                                                                                                                     |
| `td`, `th`           | `colSpan`, `rowSpan`, `headers`, and on `th` `scope`, `abbr`                                                                                                                                               |
| `ol`                 | `start`, `type`, `reversed`                                                                                                                                                                                |
| `li`                 | `value`                                                                                                                                                                                                    |
| `meter`, `progress`  | `value`, `max`, and on `meter` `min`, `low`, `high`, `optimum`                                                                                                                                             |
| `time`, `del`, `ins` | `dateTime`, and `cite` on `del` and `ins`                                                                                                                                                                  |

The rarer kinds, such as `source`, `track`, `object` or `area`, have theirs too.

Those that only have some values have them as their type, so that a typo doesn't compile:

```ts
page.get("button#save").type = "submit"; // "submit" | "button" | "reset"
page.get("input#mail").autocomplete = "work email";
page.get("img#logo").loading = "lasy"; // doesn't compile
```

When one is missing or has a wrong value, it is the default of HTML, such as `"submit"` for a button. If HTML has none, or lets the browser choose, it is `undefined`. Setting `undefined` removes it.

Addresses, such as `href`, `src` or `action`, are what is written, e.g. `"/help"`: the DOM gives the whole address instead.

### Inputs

The value, `min` and `max` depend on the type of the input. Say it in the selector, and TypeScript knows it:

```ts
const age = page.get("input#age[type='number']");
age.value; // a number, or undefined when it is empty
age.min = 18;
page.get("input#birth[type='date']").max = "2030-01-31"; // no Date: a text, which TypeScript checks
page.create("input[type='time']");
```

`get` throws when the input has another type. An input of numbers always has to be found so, as its value isn't a text: `get("input#age")` throws too, and `getAll("input")` gives values that are texts or numbers. A date that doesn't exist, such as `"2030-02-31"`, throws a `TypeError`. A checkbox and a radio button are kinds of their own: `checkbox#done`, and not `input[type='checkbox']`.

### ARIA

`aria` has the role and the ARIA attributes, without their prefix, with exact types:

```ts
const { aria } = page.get("button#menu");
aria.expanded = !aria.expanded; // a boolean, where HTML has "true" or "false"
aria.hasPopup = "menu"; // boolean | "menu" | "listbox" | "tree" | "grid" | "dialog"
aria.level = 2; // number | undefined
aria.controls = "file-menu"; // ids, with a space between them
aria.role = "menuitm"; // doesn't compile
```

- One that is missing, or that has a wrong value, is `false` if it can be a boolean, an empty text if it is a text, and `undefined` otherwise. Setting `undefined` removes it.
- Setting `false` writes `"false"`: `aria-expanded="false"` says that something is closed, and no `aria-expanded` that there is nothing to open. `element.matches("button[aria-expanded]")` tells them apart.
- For `current` and `invalid`, a wrong value is `true`, as in the ARIA standard.

## New elements

`content.add` creates an element at the end of another one, and gives it. The attributes have their names of HTML, and a function describes the rest. Both are optional:

```ts
const task = page
  .get("ul#tasks")
  .content.add("li", { class: "task", "data-task": 3 }, (li) =>
    li
      .with("label", (label) => label.with("checkbox").withText("Buy bread"))
      .with("button", { type: "button" }, (button) =>
        button.withText("Remove").onClick(({ element }) => element.closest("li")?.remove()),
      ),
  );
```

Or describe them as plain objects, for instance from your own data. A content is always a list, of objects, texts, and elements that exist already, which then move. An `undefined` one is skipped:

```ts
import type { ElementDeclaration } from "@solidora/web-page";

const toItem = (text: string, isUrgent: boolean): ElementDeclaration => ({
  kind: "li",
  attributes: { class: "task" },
  content: [text, isUrgent ? { kind: "b", content: ["!"] } : undefined],
  onClick: ({ element }) => element.classes.toggle("done"),
  onKeyDown: { Delete: ({ element }) => element.remove() },
});
page.get("ul#tasks").content.replaceWith([toItem("Buy bread", true), toItem("Call Ada", false)]);
```

`add`, `addAt`, `addSiblingAt` and `create` take both forms:

| Method                             | Adds                                                                                        |
| ---------------------------------- | ------------------------------------------------------------------------------------------- |
| `content.add(...)`                 | At the end                                                                                  |
| `content.addAt(place, ...)`        | At `"start"`, at `"end"`, or at an index among the elements                                 |
| `content.addText(text)`            | A text at the end                                                                           |
| `content.replaceWith(list)`        | A list, instead of all that was there                                                       |
| `content.clear()`                  | Nothing: it empties the element                                                             |
| `element.addSiblingAt(place, ...)` | Beside the element: `"previous"`, `"next"`, or `"start"`, `"end"` or an index in its parent |
| `page.create(...)`                 | Nowhere yet: the element is on the page once you add it. It also takes a single object      |

`content.getAll()` gives what is directly inside, and `content.text` reads or replaces everything by a text. Everything is checked before anything changes on the page, but for the `value` of a new `select`: it needs its options first.

In a function, `withAttribute("hidden")` is the same as `{ hidden: true }`, and wins over the object. A few attributes only say how an element starts, and have no property: `muted` for a new `audio` or `video`, `selected` for a new `option`, `value` for a new `checkbox`.

## Events

The page and its elements have the same methods. Each one gives a single object, with the `element` that listens (`undefined` for the page itself), the `target` where it happened, and more:

| Methods                                                                | The event also has                                      |
| ---------------------------------------------------------------------- | ------------------------------------------------------- |
| `onClick`, `onPointerDown`, `onPointerMove`, `onPointerUp`             | `position`, `button`, `buttonNumber`, `modifiers`       |
| `onPointerEnter`, `onPointerLeave`                                     | the same                                                |
| `onKeyDown`, `onKeyUp`                                                 | `key`, `isRepeated`, `modifiers`                        |
| `onValueChanging` (each character), `onValueChanged` (once it is done) | `value`, or `checked` for a checkbox and a radio button |
| `onFocused`, `onUnfocused`                                             |                                                         |
| `onOpenChanged`, for a `details`                                       | `open`                                                  |

```ts
const listener = page.onKeyDown("Control+Shift+K", (event) => event.skipBrowserAction());
listener.dispose(); // stops listening

page.onKeyDown(({ key }) => console.log(key)); // every key
```

With a selector first, they listen to all the elements inside that it finds, even those that you add later:

```ts
page.get("ul#tasks").onClick("button.remove", ({ element }) => element.closest("li")?.remove());
page.onKeyDown("input", "Enter", ({ element }) => element.unfocus());
```

- An event goes from its element to the parents, then to the page, until `event.stop()`.
- `onPointerEnter`, `onPointerLeave`, `onFocused`, `onUnfocused` and `onOpenChanged` are about one element only: to hear those of the elements inside, a parent or the page needs a selector.
- `onOpenChanged` also tells what the code opens or closes. A browser says it a little later, and once for several changes in a row, but a page in memory says each one at once.
- `button` is `"primary"`, `"middle"`, `"secondary"` or `"extra"`, for any other one. `buttonNumber` tells the extra ones apart: 4, 5 and so on. Both are `undefined` when the pointer only moves.

A shortcut is a key after its modifiers, always in the order `Control`, `Alt`, `Shift`. `Meta` is Command on a Mac, and `ControlOrMeta` is Command on a Mac but Control elsewhere. It has to be exact: `"Control+S"` doesn't react to Control+Shift+S. Letters are in upper case: `"s"` is a selector, for the `<s>` elements.

### Asking for only what it needs

A drawing only needs the events of the pointer, so it asks for `IPointerEventReceiver`, which pages and elements both have:

```ts
import { createWebPageProvider, type IPointerEventReceiver } from "@solidora/web-page";

class Drawing {
  readonly points: [number, number][] = [];

  constructor(canvas: IPointerEventReceiver) {
    canvas.onPointerDown(() => {
      const move = canvas.onPointerMove(({ position }) => {
        this.points.push([position.x, position.y]);
      });
      const up = canvas.onPointerUp(() => {
        move.dispose();
        up.dispose();
      });
    });
  }
}

const page = createWebPageProvider().asNative().create();
new Drawing(page.get("canvas#drawing"));
```

## Swapping a section

Replacing a large section takes time, as the browser computes the place of everything in it. `prepareSwap` does most of it in advance, while the user still sees and uses the old version:

```ts
const prepared = await page.get("ul#tasks").prepareSwap((next) => {
  // next is a copy of the list, with nothing inside
  for (const text of ["Buy bread", "Call Ada"]) {
    next.content.add("li", (task) => task.withText(text));
  }
});
const tasks = prepared.swap(); // shows it, and gives the new list
```

- The function can be `async`, for instance to load what it needs.
- `prepared.dispose()` forgets the new version instead.
- Use the same ids in both versions: the new one only gets them at the swap, so `get` always finds what the user sees.
- What has the same id and the same kind in both versions keeps its focus, its scroll position, and what the user typed, checked or chose. The rest is new.
- A swap never waits for the user. If they press a button before it and release after it, the button with the same id gets the click, without the few permissions that a browser only gives to a real click, such as opening a window.
- Listeners stay on the old elements: put them on the page or on a parent of the section, with a selector, or add them to the new elements. After an `await`, an element that you found before may be an old one: find it again.
- Any element of the page can be swapped, but not the body.

With 1,000 rows, showing the new version took 4 ms in Chrome and 9 ms in Firefox, instead of 30 ms and 25 ms. How much you gain depends on the page:

- **Style the section with classes, not ids.** The new version has no id until the swap, so a rule such as `#tasks li` applies only then: a swap can take longer than without a preparation.
- In a flex row, or in a grid with a gap, the browser can't draw the new version in advance. The swap works, but isn't faster.
- During a preparation, both versions are in the page. It can show if the styles count elements, as `:last-child` or `:nth-child` do.

## Native provider

`createWebPageProvider().asNative()` uses the page that the code runs in. It needs a browser: elsewhere, `create()` throws a `TypeError`.

```ts
import { createWebPageProvider } from "@solidora/web-page";

const page = createWebPageProvider().asNative().create();
```

Create it once the page is there: load your code with `<script type="module">`, which waits for it.

A page without a bundler can import the package from a CDN, as it has no dependency:

```html
<script type="module">
  import { createWebPageProvider } from "https://cdn.jsdelivr.net/npm/@solidora/web-page@0.2.0/dist/index.mjs";

  const page = createWebPageProvider().asNative().create();
</script>
```

## Manual provider

`@solidora/web-page/deterministic` keeps a page in memory. Its only elements are those that your test declares, and nothing happens until your test acts. The listeners have all run when a method of `actor` returns.

```ts
import { createWebPageProvider } from "@solidora/web-page/deterministic";

const page = createWebPageProvider()
  .asManual((manual) =>
    manual
      .withInitialBody((body) => body.with("button", { id: "save", disabled: true }))
      .withKeyboard("mac"),
  )
  .create();
```

- `withInitialBody` declares what the body contains at first. Without it, the body is empty. It describes elements as [everywhere else](#new-elements), in chained calls or as a list of plain objects, with their events.
- `withKeyboard` is `"pc"` (the default) or `"mac"`, whatever computer runs the test.

### The actor

The actor does what a user can do on the page. Every element of a manual page has an `actor`:

| Method                                     | On                          |
| ------------------------------------------ | --------------------------- |
| `actor.click()`                            | Every element               |
| `actor.pointerDown()`                      | Every element               |
| `actor.pointerMove()`, `actor.pointerUp()` | Every element, and the page |
| `actor.press("Control+S")`                 | Every element, and the page |
| `actor.type("Ada")`                        | `input` and `textarea`      |
| `actor.selectOption("BE")`                 | `select`                    |

On the page, they act where the focus or the pointer is. Those of the pointer take a `position` and `modifiers`, and a `button` when one goes down or up (`"extra"` needs its `buttonNumber`). Those that send one event say whether the code skipped the action of the browser:

```ts
page.get("canvas#drawing").actor.pointerDown({ position: { x: 5, y: 6 }, button: "secondary" });
page.get("canvas#drawing").actor.pointerUp({ modifiers: { shift: true } });
expect(page.actor.press("Control+S").isBrowserActionSkipped).toBe(true);
```

The actor does what a browser would let a user do: a click gives the focus, checks a checkbox, goes from a label to its field and opens a `details` from its `summary`, and a disabled button, or one in a disabled `fieldset`, has no click. An error thrown by one of your listeners goes up to the test.

Some effects are not simulated: `press` sends the events of the keys, and never writes, moves the focus or clicks. Only Enter does more: it ends the change of an `input`. `type` writes any text, whatever the `maxLength` or the `pattern`. Submitting a form, opening a popover, scrolling, the clipboard and dropping files don't exist either. A `hidden` or `inert` element still reacts to your test, though a real user couldn't use it.

The drawing above, in a test:

```ts
it("draws while the button is down", () => {
  const page = createWebPageProvider()
    .asManual((manual) => manual.withInitialBody((body) => body.with("canvas", { id: "drawing" })))
    .create();
  const canvas = page.get("canvas#drawing");
  const drawing = new Drawing(canvas);

  canvas.actor.pointerDown();
  page.actor.pointerMove({ position: { x: 50, y: 60 } });
  page.actor.pointerUp();
  page.actor.pointerMove({ position: { x: 70, y: 80 } });

  expect(drawing.points).toEqual([[50, 60]]);
});
```

## Same content in production and in tests

The native provider also has `withInitialBody`, so that both can start with the same content:

```ts
import type { InitialContent } from "@solidora/web-page";

const content: readonly InitialContent[] = [
  { kind: "input", attributes: { id: "name" } },
  { kind: "button", attributes: { id: "add" }, content: ["Add"] },
];

// from "@solidora/web-page"
createWebPageProvider()
  .asNative((native) => native.withInitialBody(content))
  .create();

// from "@solidora/web-page/deterministic"
createWebPageProvider()
  .asManual((manual) => manual.withInitialBody(content))
  .create();
```

- In production, it replaces everything that the body contains, each time that `create()` is called. The user sees nothing of it until your code runs, unlike the HTML of the page.
- If your HTML describes the page instead, remember that it has none of the events that a test declares in `withInitialBody`: your code must add them.

## Addons

An addon gives the page something more, in production and in tests. Give it to `use()`, before the mode.

### Keeping the names of the DOM

[`@solidora/web-page-addon-compat`](https://npmx.dev/package/@solidora/web-page-addon-compat) gives the page a `document` with the DOM's own names and types, `page.compat.document`. Use it to move existing code to an injected page: put `page.compat.` before `document`, then move to the main API step by step, as both work on the same page.

::: code-group

```bash [npm]
npm install @solidora/web-page-addon-compat
```

```bash [deno]
deno add jsr:@solidora/web-page-addon-compat
```

:::

```ts
import { createWebPageProvider, type IWebPageProvider } from "@solidora/web-page";
import { addon, type WithCompatApi } from "@solidora/web-page-addon-compat";

class Counter {
  constructor({ compat: { document } }: IWebPageProvider & WithCompatApi) {
    const count = document.getElementById("count")!;

    document.querySelector("#more")!.addEventListener("click", () => {
      count.textContent = String(Number(count.textContent) + 1);
    });
  }
}

new Counter(createWebPageProvider().use(addon()).asNative().create());
```

In tests, the addon comes from its own `/deterministic` entry point:

```ts
import { createWebPageProvider } from "@solidora/web-page/deterministic";
import { addon } from "@solidora/web-page-addon-compat/deterministic";

it("counts the clicks", () => {
  const page = createWebPageProvider()
    .use(addon())
    .asManual((manual) =>
      manual.withInitialBody((body) =>
        body.with("button", { id: "more" }).with("output", { id: "count" }),
      ),
    )
    .create();
  new Counter(page);

  page.get("button#more").actor.click();

  expect(page.get("output#count").content.text).toBe("1");
});
```

- In production, the elements and the events are the browser's own: `instanceof HTMLElement` is true, and other libraries take them. In tests, they are in memory.
- `page.compat.document`, and the elements in tests, have the most common members of the DOM, not all of them. One that is missing throws an error that says so, instead of giving `undefined`. Its [README](https://github.com/solidora/web-page-ts/blob/web-page-addon-compat-v0.1.0/packages/addon-compat/README.md#what-it-has) lists them.
- The types are TypeScript's own ones: your `tsconfig.json`, or `deno.json`, needs `"dom"` in its `lib`.

### Making your own

Write a function that makes the addon, and give what it returns to `use()`:

```ts
import { createWebPageProvider, type IAddon } from "@solidora/web-page";

interface IWithForms {
  readonly forms: { setDisabled(isDisabled: boolean): void };
}

const formsAddon = (): IAddon<IWithForms> => ({
  name: "forms",
  attach: ({ page }) => ({
    forms: {
      setDisabled(isDisabled) {
        for (const button of page.getAll("button")) button.disabled = isDisabled;
      },
    },
  }),
});

const page = createWebPageProvider().use(formsAddon()).asNative().create();
page.forms.setDisabled(true); // the code asks for IWebPageProvider & IWithForms
```

- `attach` runs once for each page, when its initial body is there. It gets the `page`, the `mode` (`"native"` or `"manual"`), and the `document` that the page is built on: the browser's own one in native mode, one in memory in tests.
- An addon can't replace what the page already has.
- An addon for one mode only is an `IAddon<…, INativeAddonHost>`, or an `IAddon<…, IManualAddonHost>`, which also gets the actor. The other mode then doesn't take it.

## Errors

- `Error`: an element that is missing or of another kind, an addon used twice or that adds what the page already has, or, in a test, something that the actor can't do.
- `TypeError`: a wrong argument, or a native provider without a page.
- `RangeError`: a place that its parent doesn't have, such as an index that is too big.

## Links

- [API reference](/typescript/web-page/api/)
- [Playground](https://stackblitz.com/github/solidora/web-page-ts/tree/web-page-v0.2.0/playground)
- [Source on GitHub](https://github.com/solidora/web-page-ts)
- `@solidora/web-page` on [npm](https://npmx.dev/package/@solidora/web-page) and [JSR](https://jsr.io/@solidora/web-page)
- `@solidora/web-page-addon-compat` on [npm](https://npmx.dev/package/@solidora/web-page-addon-compat) and [JSR](https://jsr.io/@solidora/web-page-addon-compat)
