# UiMultiSelectTestParts

Rendered multiple-selection parts that extend [`UiSelectTestParts`](UiSelectTestParts.md) with a Clear action.

## API

### Import

```ts
import type { UiMultiSelectTestParts } from '@uninterface/testing/playwright'
```

### Declaration

```ts
export interface UiMultiSelectTestParts extends UiSelectTestParts {
  clear: Locator
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `clear` | `Locator` | Locate the native or integrated Clear action. |

## Usage

The backend maps the native/composite interaction and the native or integrated clear action; mappings do not mutate controls. Native listbox adapters reuse native select parts; popup adapters identify their trigger and listbox. The shared clear operation focuses and hovers the editor before using its clear affordance. Verify mappings against rendered controls and modal-owned popups.

Shared picker members are listed in [`UiSelectTestParts`](UiSelectTestParts.md).
