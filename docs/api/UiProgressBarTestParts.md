# UiProgressBarTestParts

Returned by `ui.progressBar(bar)`. **track** is the rendered extent on which
progress is painted. **fill** is the active extent or animated segment. Use
measured geometry to verify a fraction and visible partial paint. Assert the
progress bar’s accessible value or indeterminate state through its semantic
locator.

## API

### Import

```ts
import type { UiProgressBarTestParts } from '@uninterface/testing/playwright'
```

### Declaration

```ts
export interface UiProgressBarTestParts<Part = Locator> {
  track: Part
  fill: Part
}
```

### Type parameters

| Type parameter | Default | Meaning |
| --- | --- | --- |
| `Part` | `Locator` | Representation of a rendered part in the test runner. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `track` | `Part` | Locate the painted full progress track. |
| `fill` | `Part` | Locate the painted progress fill. |

## Usage

See [presentation mappings](presentation-parts.md).
