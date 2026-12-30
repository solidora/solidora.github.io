---
replaces: "`document`, `window`"
---

# @solidora/web-page ([v0.1.0-typescript](https://github.com/solidora/web-page-ts/tree/web-page-v0.1.0))

[`@solidora/web-page`](https://npmx.dev/package/@solidora/web-page) makes the page an injectable dependency. Code that finds elements, changes them, and reacts to clicks, typing or shortcuts receives a provider instead of calling `document` and `window` directly. The page of the browser in production. A page in memory in tests, where your test is the user.

ESM and CommonJS, tree-shakable, for browsers. The deterministic provider also runs in Node, Deno, Bun and Workers.

::: warning Pre-1.0
`@solidora/web-page` is still before its first major version and may get breaking changes.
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

Or [try it online](https://stackblitz.com/github/solidora/web-page-ts/tree/web-page-v0.1.0/playground), without installing anything.

## Quick start

```ts
import { createWebPageProvider, type IWebPageProvider } from "@solidora/web-page";

class TaskList {
  constructor(page: IWebPageProvider, save: (tasks: readonly string[]) => void) {
    const name = page.getElement("input#name");
    const tasks = page.getElement("ul#tasks");

    page.getElement("button#add").onClick(() => {
      const task = page.createElement("li");
      task.textContent = name.value;
      tasks.append(task);
      name.value = "";
    });
    tasks.onClick((event) => event.target.closest("li")?.remove());
    page.onKeyDown("ControlOrMeta+S", (event) => {
      event.preventDefault();
      save(page.getElements("ul#tasks > li").map((task) => task.textContent));
    });
  }
}

// use the page of the browser
new TaskList(createWebPageProvider().asNative().create(), (tasks) => send(tasks));
```

In tests, declare what the page contains, then be the user:

```ts
import { createWebPageProvider } from "@solidora/web-page/deterministic";

it("adds, removes and saves tasks", () => {
  // create a page in memory
  const page = createWebPageProvider()
    .asManual((manual) =>
      manual.withInitialBody((body) =>
        body
          .withElement("input", { id: "name" })
          .withElement("button", { id: "add" })
          .withElement("ul", { id: "tasks" }, (tasks) =>
            tasks.withElement("li", { textContent: "Buy bread" }),
          ),
      ),
    )
    .create();
  const save = vi.fn();
  new TaskList(page, save);

  // be the user
  page.getElement("input#name").user.type("Call Ada");
  page.getElement("button#add").user.click();
  page.getElements("ul#tasks > li")[0].user.click(); // removes "Buy bread"
  page.user.press("Control+S");

  expect(save).toHaveBeenCalledWith(["Call Ada"]);
});
```

::: info A small part of the DOM
The provider has the DOM's own names, but it isn't a copy of the DOM. There is no layout, no styles, and no HTML parser: only a real browser can tell whether a button is visible. Components of a framework that uses the DOM by itself, such as React or Vue, still need the tools made for them.
:::

## Elements

An element is found by its kind, which gives its type, and by a CSS selector for more. Kinds are the HTML tag names, but for `"checkbox"` and `"radio"`, which are inputs in HTML.

| Method                      | Gives                                                            |
| --------------------------- | ---------------------------------------------------------------- |
| `getElement("kind#id")`     | The element. Throws when it is missing                           |
| `getElement(kind, { id })`  | The same, for any id                                             |
| `getElements(kind)`         | Every element of this kind, in page order: elements also have it |
| `getElements(kind, filter)` | Those that have some classes and attributes                      |
| `getElements(selector)`     | Every element that a selector finds, e.g. `"ul#tasks > li.done"` |
| `createElement(kind)`       | A new element, which is not on the page until you `append` it    |

`getElement` also throws when the element is of another kind. For an element that may be missing, use the list, which is then empty:

```ts
const [banner] = page.getElements("div#banner");
banner?.remove();
```

### Selectors

TypeScript reads the selector: its last part gives the type of the elements, and a mistake doesn't compile.

```ts
page.getElement("input#name").value;
page.getElement(`li#task-${number}`).remove();
page.getElements("checkbox.urgent").filter(({ checked }) => checked);
page.getElements("ul#tasks > li.done").forEach((task) => task.remove());
page.getElements('a[target="_blank"]').forEach((link) => (link.rel = "noopener"));
page.getElements("input, textarea").map(({ value }) => value);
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

As in the DOM, `element.getElements("ul li")` gives what is inside of the element, but its `ul` can be a parent of it.

### What a selector can't say

Ids, classes and values with characters that CSS uses go outside of the selector:

```ts
page.getElement("li", { id: "1.2" });
page.getElements("li", { classNames: ["done", "md:flex"] });
page.getElements("a", { attributes: { title: 'Say "hi"', target: true } });
```

Elements must have all of it. `true` is for an attribute that is there, whatever its value: `{ "aria-hidden": true }` also finds `aria-hidden="false"`, and `{ "aria-hidden": "true" }` doesn't.

### Using an element

An element has the DOM's own names:

```ts
const country = page.getElement("select#country");
country.value = "BE"; // the code chooses: no event
country.textContent; // also id, classList
country.focus(); // also blur, append, remove, closest
```

A method that finds nothing gives `undefined`, never `null`.

## Attributes

The usual attributes are properties, typed by the kind. When missing, a text is empty and a boolean is `false`, unless said otherwise below:

| Kind                 | Properties                                                                                                                                           |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Every element        | `id`, `title`, `lang`, `dir`, `accessKey`, `hidden`, `inert`, `contentEditable`, `draggable`, `spellcheck`, `translate`, `inputMode`, `enterKeyHint` |
| `a`                  | `href`, `target`, `rel`, `download`, `hreflang`, `type`, `ping`, `referrerPolicy`                                                                    |
| `img`                | `src`, `alt`, `srcset`, `sizes`, `useMap`, `isMap`, `loading`, `decoding`, `fetchPriority`, `crossOrigin`, `referrerPolicy`                          |
| `audio`, `video`     | `src`, `controls`, `autoplay`, `loop`, `preload`, `crossOrigin`, and `poster` on `video`                                                             |
| `iframe`             | `src`, `name`, `allow`, `loading`, `referrerPolicy`                                                                                                  |
| `form`               | `name`, `action`, `method`, `enctype`, `target`, `rel`, `autocomplete`, `noValidate`                                                                 |
| `fieldset`           | `name`, `disabled`                                                                                                                                   |
| `label`              | `htmlFor`                                                                                                                                            |
| `input`, `textarea`  | `name`, `placeholder`, `autocomplete`, `required`, `readOnly`, `disabled`                                                                            |
| `input`              | also `type`, `accept`, `pattern`, `min`, `max`, `step`, `multiple`                                                                                   |
| `select`             | `name`, `autocomplete`, `required`, `multiple`, `disabled`                                                                                           |
| `checkbox`, `radio`  | `name`, `required`, `disabled`                                                                                                                       |
| `button`             | `type`, `name`, `value`, `disabled`                                                                                                                  |
| `option`, `optgroup` | `label`, `disabled`                                                                                                                                  |
| `details`, `dialog`  | `open`                                                                                                                                               |
| `th`                 | `scope`                                                                                                                                              |

Those that only have some values have them as their type, so that a typo doesn't compile:

```ts
page.getElement("button#save").type = "submit"; // "submit" | "button" | "reset"
page.getElement("input#mail").autocomplete = "work email";
page.getElement("img#logo").loading = "lasy"; // doesn't compile
```

When one is missing or has a wrong value, it is the default of HTML, such as `"submit"` for a button. If HTML has none, or lets the browser choose, it is `undefined`. Setting `undefined` removes it.

Addresses, such as `href`, `src` or `action`, are what is written, e.g. `"/help"`: the DOM gives the whole address instead.

### Inputs

`min` and `max` depend on the type of the input. Say it in the selector, and TypeScript knows it:

```ts
page.getElement("input#age[type='number']").min = 18; // number | undefined
page.getElement("input#birth[type='date']").max = "2030-01-31"; // no Date: a text, which TypeScript checks
page.getElement("input#age").min; // a number, or the text of a date or a time
page.createElement("input[type='time']");
```

`getElement` throws when the input has another type. A date that doesn't exist, such as `"2030-02-31"`, throws a `TypeError`. A checkbox and a radio button are kinds of their own: `checkbox#done`, and not `input[type='checkbox']`.

### ARIA

Every element also has `role` and the ARIA attributes, such as `ariaLabel` for `aria-label`, with exact types:

```ts
const menu = page.getElement("button#menu");
menu.ariaExpanded = !menu.ariaExpanded; // a boolean, where the DOM has "true" or "false"
menu.ariaHasPopup = "menu"; // boolean | "menu" | "listbox" | "tree" | "grid" | "dialog"
menu.ariaLevel = 2; // number | undefined
menu.ariaSort = "ascendin"; // doesn't compile
```

- One that is missing, or that has a wrong value, is `false` if it can be a boolean, an empty text if it is a text, and `undefined` otherwise. Setting `undefined` removes it.
- Setting `false` writes `"false"`: `aria-expanded="false"` says that something is closed, and no `aria-expanded` that there is nothing to open. Use `getAttribute` to tell them apart.
- For `ariaCurrent` and `ariaInvalid`, a wrong value is `true`, as in the ARIA standard.
- Those that contain ids, such as `aria-controls`, and several roles or `aria-relevant` values together, need `setAttribute`.

For any other attribute, yours included, use `getAttribute`, `setAttribute` and `removeAttribute`. They accept any name, so a typo compiles:

```ts
country.setAttribute("aria-controls", "city");
country.getAttribute("tooltip"); // undefined when it is missing
```

## Events

The page and its elements have the same methods: `onClick`, `onPointerDown`, `onPointerMove`, `onPointerUp`, `onKeyDown`, `onKeyUp`, `onInput` and `onChange`. An event goes from its element to the parents, then to the page. Elements also have `onFocus` and `onBlur`, which stay on them.

```ts
const listener = page.onKeyDown("Control+Shift+K", (event) => event.preventDefault());
listener.dispose(); // stops listening

page.onKeyDown((event) => console.log(event.key)); // every key
```

A shortcut is a key after its modifiers, always in the order `Control`, `Alt`, `Shift`. `Meta` is Command on a Mac, and `ControlOrMeta` is Command on a Mac but Control elsewhere. It has to be exact: `"Control+S"` doesn't react to Control+Shift+S.

### Asking for only what it needs

A drawing only needs the events of the pointer, so it asks for `IPointerEventReceiver`, which pages and elements both have:

```ts
import { createWebPageProvider, type IPointerEventReceiver } from "@solidora/web-page";

class Drawing {
  readonly points: [number, number][] = [];

  constructor(canvas: IPointerEventReceiver) {
    canvas.onPointerDown(() => {
      const move = canvas.onPointerMove(({ clientX, clientY }) => {
        this.points.push([clientX, clientY]);
      });
      const up = canvas.onPointerUp(() => {
        move.dispose();
        up.dispose();
      });
    });
  }
}

const page = createWebPageProvider().asNative().create();
new Drawing(page.getElement("canvas#drawing"));
```

## Swapping a section

Replacing a large section takes time, as the browser computes the place of everything in it. `prepareSwap` does most of it in advance, while the user still sees and uses the old version:

```ts
const prepared = await page.getElement("ul#tasks").prepareSwap((next) => {
  // next is a copy of the list, with nothing inside
  for (const text of ["Buy bread", "Call Ada"]) {
    const task = page.createElement("li");
    task.textContent = text;
    next.append(task);
  }
});
const tasks = prepared.swap(); // shows it, and gives the new list
```

- The function can be `async`, for instance to load what it needs.
- `prepared.dispose()` forgets the new version instead.
- Use the same ids in both versions: the new one only gets them at the swap, so `getElement` always finds what the user sees.
- What has the same id and the same kind in both versions keeps its focus, its scroll position, and what the user typed, checked or chose. The rest is new.
- A swap never waits for the user. If they press a button before it and release after it, the button with the same id gets the click, without the few permissions that a browser only gives to a real click, such as opening a window.
- Listeners stay on the old elements: put them on the page or on a parent of the section, or add them to the new elements. After an `await`, an element that you found before may be an old one: find it again.
- Any element of the page can be swapped, but not the body.

With 1,000 rows, showing the new version took 5 ms in Chrome and 11 ms in Firefox, instead of 32 ms and 26 ms. How much you gain depends on the page:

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
  import { createWebPageProvider } from "https://cdn.jsdelivr.net/npm/@solidora/web-page@0.1.0/dist/index.mjs";

  const page = createWebPageProvider().asNative().create();
</script>
```

## Manual provider

`@solidora/web-page/deterministic` keeps a page in memory. Its only elements are those that your test declares, and nothing happens until your test makes the user act. The listeners have all run when a method of `user` returns.

```ts
import { createWebPageProvider } from "@solidora/web-page/deterministic";

const page = createWebPageProvider()
  .asManual((manual) =>
    manual
      .withInitialBody((body) => body.withElement("button", { id: "save", disabled: true }))
      .withKeyboard("mac"),
  )
  .create();
```

- `withInitialBody` declares what the body contains at first. Without it, the body is empty.
- `withElement` takes a kind, its options (`id`, `textContent`, `classNames`, `attributes`, and `value`, `checked` or `disabled` for the kinds that have them) and a function declaring what it contains.
- `withKeyboard` is `"pc"` (the default) or `"mac"`, whatever computer runs the test.

### The user

Every element of a manual page has a `user`:

| Method                                   | On                          |
| ---------------------------------------- | --------------------------- |
| `user.click()`                           | Every element               |
| `user.pointerDown()`                     | Every element               |
| `user.pointerMove()`, `user.pointerUp()` | Every element, and the page |
| `user.press("Control+S")`                | Every element, and the page |
| `user.type("Ada")`                       | `input` and `textarea`      |
| `user.selectOption("BE")`                | `select`                    |

On the page, they act where the focus or the pointer is. Those that send one event say whether the code prevented it:

```ts
expect(page.user.press("Control+S").defaultPrevented).toBe(true);
```

The user does what a browser would let them do: a click gives the focus, checks a checkbox and goes from a label to its field, and a disabled button, or one in a disabled `fieldset`, has no click. An error thrown by one of your listeners goes up to the test.

Some effects are not simulated: `press` only sends the events of the keys, and never writes, moves the focus or clicks. Submitting a form, scrolling, the clipboard and dropping files don't exist either. A click doesn't open a `details`. A `hidden` or `inert` element still reacts to your test, though a real user couldn't use it.

The drawing above, in a test:

```ts
it("draws while the button is down", () => {
  const page = createWebPageProvider()
    .asManual((manual) =>
      manual.withInitialBody((body) => body.withElement("canvas", { id: "drawing" })),
    )
    .create();
  const canvas = page.getElement("canvas#drawing");
  const drawing = new Drawing(canvas);

  canvas.user.pointerDown();
  page.user.pointerMove({ clientX: 50, clientY: 60 });
  page.user.pointerUp();
  page.user.pointerMove({ clientX: 70, clientY: 80 });

  expect(drawing.points).toEqual([[50, 60]]);
});
```

## Errors

- `Error`: an element that is missing or of another kind, or, in a test, something that the user can't do.
- `TypeError`: a wrong argument, or a native provider without a page.

## Links

- [API reference](/typescript/web-page/api/)
- [Playground](https://stackblitz.com/github/solidora/web-page-ts/tree/web-page-v0.1.0/playground)
- [Source on GitHub](https://github.com/solidora/web-page-ts)
- [npm](https://npmx.dev/package/@solidora/web-page) and [JSR](https://jsr.io/@solidora/web-page)
