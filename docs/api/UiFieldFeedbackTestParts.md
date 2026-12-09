# UiFieldFeedbackTestParts

Returned asynchronously by `ui.fieldFeedback(editor)`. **message** locates
the associated error description, which may be hidden when feedback is a
tooltip. **tooltip** locates the rendered floating error for that field even
when teleported. **invalidSurface** locates the rendered editor or ancestor
carrying invalid presentation. An absent part yields an empty locator.
Check the editor’s actual accessible association separately.

## API

### Import

```ts
import type { UiFieldFeedbackTestParts } from '@uninterface/testing/playwright'
```

### Declaration

```ts
export interface UiFieldFeedbackTestParts<Part = Locator> {
  message: Part
  tooltip: Part
  invalidSurface: Part
}
```

### Type parameters

| Type parameter | Default | Meaning |
| --- | --- | --- |
| `Part` | `Locator` | Representation of a rendered part in the test runner. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `message` | `Part` | Locate the rendered validation message. |
| `tooltip` | `Part` | Locate its tooltip surface when feedback uses a tooltip. |
| `invalidSurface` | `Part` | Locate the editor or shared frame surface displaying invalid state. |

## Usage

See [presentation mappings](presentation-parts.md).
