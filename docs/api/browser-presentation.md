# Browser presentation

Use the [rendered presentation mappings](presentation-parts.md) to identify the target before measuring paint. For the border kind, the test should also compare the focused and resting border to establish that focus visibly changes the surface.

Pass the actual rendered surface. Use the backend adapter when the semantic
control and its painted surface are different elements.

## API

### Import

```ts
import {
  expectContainedFocusPaint,
  readContainedFocusPaint,
  waitForPresentation,
} from '@uninterface/testing/playwright'
import type { FocusPaint } from '@uninterface/testing/playwright'
```

### waitForPresentation

#### Declaration

```ts
export declare function waitForPresentation(surface: Locator): Promise<void>
```

This helper waits for visibility and for
pending or running animations on the surface and its ancestors to settle.

#### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `surface` | `Locator` | The painted surface to measure. Choose one that comes to rest. |

#### Returns

| Return value | Meaning |
| --- | --- |
| `Promise<void>` | Resolves once the surface is visible and the relevant animations settle. |

### expectContainedFocusPaint

#### Declaration

```ts
export declare function expectContainedFocusPaint(
  paint: FocusPaint,
): Promise<void>
```

This helper waits for presentation and
asserts that focus paint is visible and fits within clipping ancestors.
Focus the control before calling it.

#### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `paint` | [`FocusPaint`](#focuspaint) | Describes the paint visible in the focused state. |

#### Returns

| Return value | Meaning |
| --- | --- |
| `Promise<void>` | Resolves when the focus paint assertion passes. |

### readContainedFocusPaint

#### Declaration

```ts
export declare function readContainedFocusPaint(
  element: Element,
  paint: Omit<FocusPaint, 'target'>,
):
  | {
      fits: boolean
      reason: string
      shadow?: undefined
      kind?: undefined
      ancestor?: undefined
    }
  | {
      fits: boolean
      reason: string
      shadow: string
      kind?: undefined
      ancestor?: undefined
    }
  | {
      fits: boolean
      reason: string
      kind: 'outline' | 'inset-shadow' | 'underline' | 'background' | 'border'
      shadow?: undefined
      ancestor?: undefined
    }
  | {
      fits: boolean
      reason: string
      ancestor: string
      shadow?: undefined
      kind?: undefined
    }
  | {
      fits: boolean
      reason?: undefined
      shadow?: undefined
      kind?: undefined
      ancestor?: undefined
    }
```

Pass `readContainedFocusPaint(element, paint)` to `Locator.evaluate`. It returns
`{ fits: true }` on success or `{ fits: false, reason, ...details }` with failure
diagnostics.

#### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `element` | `Element` | The browser DOM element supplied by Playwright. |
| `paint` | `Omit<`[`FocusPaint`](#focuspaint)`, 'target'>` | The paint description passed to the browser. |

#### Returns

| Return value | Meaning |
| --- | --- |
| `ReturnType<typeof readContainedFocusPaint>` | Reports whether the paint fits. A failure includes `reason` and may include the offending `shadow`, paint `kind`, or clipping `ancestor`. |

### FocusPaint

#### Declaration

```ts
export interface FocusPaint {
  target: Locator
  kind: 'outline' | 'inset-shadow' | 'underline' | 'background' | 'border'
  pseudo?: '::before' | '::after'
  inset?: boolean
}
```

#### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `target` | `Locator` | Element that displays the focus paint. |
| `kind` | `'outline' \| 'inset-shadow' \| 'underline' \| 'background' \| 'border'` | Treatment the backend paints in the focused state. |
| `pseudo` | `'::before' \| '::after'` | Optional. Identifies the pseudo-element that paints the treatment. |
| `inset` | `boolean` | Optional. Set to `true` to require an outline to stay within the target. |
