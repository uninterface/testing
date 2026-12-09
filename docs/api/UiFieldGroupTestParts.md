# UiFieldGroupTestParts

Returned by `ui.fieldGroup(group)`. **label** identifies the actual group
title or legend, including an associated visually hidden title. **controlArea**
is the rendered region containing the group’s editors. It may be the group
itself where the editors have no additional shared wrapper. Inspect each
editor’s own label through `field()`.

## API

### Import

```ts
import type { UiFieldGroupTestParts } from '@uninterface/testing/playwright'
```

### Declaration

```ts
export interface UiFieldGroupTestParts<Part = Locator> {
  label: Part
  controlArea: Part
  required: {
    elements: Part
    before: Part
    after: Part
  }
}
```

### Type parameters

| Type parameter | Default | Meaning |
| --- | --- | --- |
| `Part` | `Locator` | Representation of a rendered part in the test runner. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `label` | `Part` | Locate the actual title or legend, including a visually hidden label. |
| `controlArea` | `Part` | Locate the shared editor region or the group when there is no shared wrapper. |
| `required` | `{ elements: Part; before: Part; after: Part }` | Locate explicit required markers and the hosts that paint before/after markers. |

## Usage

The Playwright mapping includes `required.elements` for explicit required
markers and `required.before` and `required.after` for elements that paint
generated markers. Inspect the rendered content of those pseudo-elements to
count visible markers. Mounted DOM mappings expose the label and control area.

See [presentation mappings](presentation-parts.md).
