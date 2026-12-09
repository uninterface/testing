# UiSelectTestParts

Backend mappings for the rendered parts of one native or composite select.

## API

### Import

```ts
import type { UiSelectTestParts } from '@uninterface/testing/playwright'
```

### Declaration

```ts
export interface UiSelectTestParts {
  kind: 'native' | 'composite'
  trigger: Locator
  selection: Locator
  selectedLabelInValue?: boolean
  popup(): Promise<Locator>
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | `'native' \| 'composite'` | Distinguish a native select from a composite picker. |
| `trigger` | `Locator` | Locate the semantic control that opens the picker. |
| `selection` | `Locator` | Locate the rendered selected label. |
| `selectedLabelInValue` | `boolean` | Optional. Set to `true` if the control exposes the canonical label as its input value. |
| `popup` | `() => Promise<Locator>` | Resolve the instance-owned picker surface. Return the select itself for native option inspection. |

## Usage

The rendered select mapping has `kind: "native" | "composite"`, `trigger: Locator`, `selection: Locator`, and `popup(): Promise<Locator>`. Selection locates displayed label text. Popup resolves the instance-owned surface containing status and candidates, which can enclose the accessible listbox. A native mapping returns the select itself for DOM option inspection. The browser harness exposes the owned surface for open composite pickers through `popupSurface()`. Verify mapping when upgrading a toolkit.

Set `selectedLabelInValue: true` when a composite control exposes its canonical selected label through the actual input value. The default composite mapping uses the control's accessible description when the value display is customized.
