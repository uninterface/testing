# UiUploadRegionTestParts

Returned asynchronously by `ui.uploadRegion(region)`. **surface** locates
the rendered region. **chooser** finds the actual chooser action.
**chooserFocus** describes its rendered focus paint using [`FocusPaint`](browser-presentation.md#focuspaint).
Resolve again when ready changes to recovery, since a different surface or
button can paint the indication. Test normal keyboard activation and focus
before inspecting paint.

## API

### Import

```ts
import type { UiUploadRegionTestParts } from '@uninterface/testing/playwright'
```

### Declaration

```ts
export interface UiUploadRegionTestParts {
  surface: Locator
  chooser: Locator
  chooserFocus: FocusPaint
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `surface` | `Locator` | Locate the region's painted surface. |
| `chooser` | `Locator` | Locate the native or mapped file chooser. |
| `chooserFocus` | [`FocusPaint`](browser-presentation.md#focuspaint) | Describe the chooser's keyboard focus paint. |

## Usage

See [presentation mappings](presentation-parts.md).
