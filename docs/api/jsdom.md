# jsdom environment

Use `@uninterface/testing/jsdom` with jsdom 27.4.0. Construct a fresh
`JSDOM` instance per test, configure its window before mounting the fixture,
and close it during cleanup. The helpers apply changes to the supplied window.

## API

### Import

```ts
import {
  installDisabledButtonBlur,
  installDomEnvironment,
  installMenuDomEnvironment,
  isChecked,
  withBuiltDomFixture,
} from '@uninterface/testing/jsdom'
```

### Environment helpers

The signatures describe the values expected by these JavaScript helpers. `DOMWindow` is the window supplied by jsdom.

### installDomEnvironment

#### Signature

```ts
declare function installDomEnvironment(window: DOMWindow): void
```

#### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `window` | `DOMWindow` | Install common mounted-DOM shims, including observers, scroll and `DataTransfer`. |

### installMenuDomEnvironment

#### Signature

```ts
declare function installMenuDomEnvironment(window: DOMWindow): void
```

#### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `window` | `DOMWindow` | Install the common shims and visibility and hit-test fallbacks for menu focus tests. |

### installDisabledButtonBlur

#### Signature

```ts
declare function installDisabledButtonBlur(window: DOMWindow): void
```

#### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `window` | `DOMWindow` | Blur a focused button when it becomes disabled. |

### isChecked

#### Signature

```ts
declare function isChecked(control: Element): boolean
```

#### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `control` | `Element` | Native or ARIA checkbox or radio. |

#### Returns

| Return value | Meaning |
| --- | --- |
| `boolean` | Whether the native input is checked or the ARIA control reports `aria-checked="true"`. |

### withBuiltDomFixture

#### Signature

```ts
declare function withBuiltDomFixture<Result>(
  build: (options: InlineConfig) => ReturnType<typeof import('vite').build>,
  entry: URL,
  inspect: (exports: unknown, window: DOMWindow) => Result | Promise<Result>,
): Promise<Result>
```

`withBuiltDomFixture(build, entry, inspect)` bundles the fixture named by a
file URL using the caller's [fixture build function](fixture-build.md) and
production Vue behavior. It
evaluates the bundle in a fresh jsdom window with `installDomEnvironment`,
calls `inspect(exports, window)`, and closes the window when the callback
finishes. The callback owns mounting and disposing any application it uses.

#### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `Result` | The value produced by the inspection callback. |

#### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `build` | `(options: InlineConfig) => ReturnType<typeof import('vite').build>` | Bound fixture builder that assembles the entry with the selected backend. |
| `entry` | `URL` | File URL of the fixture entry. |
| `inspect` | `(exports: unknown, window: DOMWindow) => Result \| Promise<Result>` | Inspect fixture exports in the temporary window. The helper awaits the callback before closing the window. |

#### Returns

| Return value | Meaning |
| --- | --- |
| `Promise<Result>` | The inspection callback’s result. The window closes on success or failure. |

## Verification

Use real browser tests for geometry, hit targets, animation and visual focus.
