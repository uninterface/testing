# UiFeedbackItemTestParts

Returned by `ui.feedbackItem(item)`. **content** is the actual keyboard
focus target for a single feedback item. **surface** is the painted item
boundary, which can be the same element. Focus and dismissal remain test
actions. Resolve a new mapping for each item when several are shown.

## API

### Import

```ts
import type { UiFeedbackItemTestParts } from '@uninterface/testing/playwright'
```

### Declaration

```ts
export interface UiFeedbackItemTestParts<Part = Locator> {
  content: Part
  surface: Part
}
```

### Type parameters

| Type parameter | Default | Meaning |
| --- | --- | --- |
| `Part` | `Locator` | Representation of a rendered part in the test runner. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `content` | `Part` | Locate the content for this one feedback delivery. |
| `surface` | `Part` | Locate the painted surface for this delivery. |

## Usage

See [presentation mappings](presentation-parts.md).
