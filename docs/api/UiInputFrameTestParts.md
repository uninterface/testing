# UiInputFrameTestParts

Use `ui.inputFrame(frame)` from the Playwright driver to find the painted
compound frame. Pass the instance that owns the editors and their supporting
content. Check geometry, focus and interaction on the mapped surface.

## API

### Import

```ts
import type { UiInputFrameTestParts } from '@uninterface/testing/playwright'
```

### Declaration

```ts
export interface UiInputFrameTestParts {
  surface: Locator
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `surface` | `Locator` | Locate the shared input frame's painted surface. |

## Usage

[Rendered parts](presentation-parts.md)
