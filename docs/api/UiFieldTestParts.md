# UiFieldTestParts

Rendered parts returned by `await ui.field(editor)` for one semantic editor. Resolve the parts again after changing presentation strategies.

## API

### Import

```ts
import type { UiFieldTestParts } from '@uninterface/testing/playwright'
```

### Declaration

```ts
export interface UiFieldTestParts {
  label: Locator
  labelTarget: Locator
  surface: Locator
  required: {
    elements: Locator
    before: Locator
    after: Locator
  }
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `label` | `Locator` | Locate the currently associated label, including the visually hidden label in hidden mode. Exclude inactive copies. |
| `labelTarget` | `Locator` | Locate the pointer receiver at the visible label's position. When the native label disables pointer events, use the interactive field surface and keep `label` on the painted label. |
| `surface` | `Locator` | Locate the painted editor surface, excluding feedback. This can be a native wrapper or the owning frame of a single editor. |
| `required` | `{ elements: Locator; before: Locator; after: Locator }` | Locate explicit markers in `elements`, which may match nothing. The `before` and `after` locators identify potential pseudo-element hosts even when markers are off. Inspect computed content to determine whether a marker is present. |

## Usage

Pass the semantic combobox for a select or the outer control for a segmented
editor. To test activation, use [`clickUiFieldLabel`](clickUiFieldLabel.md) to
click at the visible label’s position inside `labelTarget` with ordinary
Playwright actionability checks. Assert focus on the semantic editor. Exercise
pointer activation in a scenario with a visible label.

Mappings identify actual rendered parts and do not decide whether a presentation passes. The harness checks that label, label target and surface are unambiguous. The test owns expectations for names, marker count/placement, geometry and preserved identity. A missing adapter mapping fails explicitly. This initial mapping covers single editors; group legends and arbitrary composite-editor internals need separate contracts.

Verify mappings with visible, floating and hidden labels where supported, all
required-annotation modes, and native transitions. Map the actual rendered
elements, including any unexpected markers. See the [adapter contract](../adapter-contract.md).
