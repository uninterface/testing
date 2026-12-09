# UiTestTarget

Finds a semantic control by accessible name, application test ID, or an existing Playwright locator.

## API

### Import

```ts
import type { UiTestTarget } from '@uninterface/testing/playwright'
```

### Declaration

```ts
export type UiTestTarget =
  | Locator
  | {
      name: string | RegExp
    }
  | {
      testId: string
    }
```

### Variants

| Variant | Meaning |
| --- | --- |
| `Locator` | Use an existing locator for the semantic control. |
| `{ name: string \| RegExp }` | Discover the control by role and accessible name. Strings match exactly, and regular expressions use Playwright matching semantics. |
| `{ testId: string }` | Discover the control by its application-owned test ID. |

## Usage

Use one target form per lookup. Point it at the semantic control itself. Name queries use the relevant role, such as combobox or checkbox. Ambiguous matches fail. Verify accessible names and any authored test IDs in conformance tests.
