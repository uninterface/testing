# UiCheckableTestParts

The `checkable(control)` Playwright mapping takes the actual checkbox, radio
or switch.

## API

### Import

```ts
import type { UiCheckableTestParts } from '@uninterface/testing/playwright'
```

### Declaration

```ts
export interface UiCheckableTestParts {
  text: Locator
  surface: Locator
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `text` | `Locator` | Locate the visible checkable label text. |
| `surface` | `Locator` | Locate the painted checkbox, radio or switch surface. It may contain the semantic target. |

## Usage

Use the semantic target for name, state and activation. Use these parts to
measure the label and indicator. See [rendered parts](presentation-parts.md).
